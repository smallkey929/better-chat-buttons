(function () {
  let unpatches = [];
  return {
    onLoad() {
      const { metro, patcher } = vendetta;
      const m = metro.findByProps('jsx', 'jsxs');
      if (!m) throw new Error('JSX module not found');
      try {
        for (const k of ['jsx', 'jsxs']) {
          unpatches.push(patcher.before(k, m, args => {
            const [t, v] = args;
            const n = t?.displayName || t?.type?.displayName || t?.type?.name || t?.name;
            if (!v) return;
            if (n === 'ChatInputSendButton') args[1] = {...v, canSendVoiceMessage: false};
            if (n === 'ChatInputActions' || n === 'ChatInputRightActions') args[1] = {...v, shouldShowGiftButton: false};
          }));
        }
      } catch (e) { this.onUnload(); throw e; }
    },
    onUnload() { for (const undo of unpatches.splice(0).reverse()) undo(); }
  };
})()
