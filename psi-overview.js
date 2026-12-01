(() => {
  const overview = document.querySelector('.psi-overview');
  if (!overview) return;
  const controls = [...overview.querySelectorAll('[data-psi]')];
  const panels = [...overview.querySelectorAll('[data-psi-panel]')];
  const detail = overview.querySelector('#psi-detail');

  function select(key) {
    if (detail.dataset.active === key) return;
    panels.forEach(panel => { panel.hidden = panel.dataset.psiPanel !== key; });
    controls.forEach(control => {
      control.setAttribute('aria-pressed', String(control.dataset.psi === key));
    });
    detail.dataset.active = key;
  }

  controls.forEach(control => {
    control.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') select(control.dataset.psi);
    });
    control.addEventListener('focus', () => select(control.dataset.psi));
    control.addEventListener('click', () => select(control.dataset.psi));
  });
})();
