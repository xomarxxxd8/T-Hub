document.addEventListener('DOMContentLoaded', () => {
  // قائمة الموبايل
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // زر نسخ أوامر PowerShell
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;
      navigator.clipboard.writeText(codeEl.innerText.trim()).then(() => {
        const oldText = btn.innerText;
        btn.innerText = 'تم النسخ ✓';
        btn.style.background = '#3fb97c';
        btn.style.color = '#04070b';
        setTimeout(() => {
          btn.innerText = oldText;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);
      });
    });
  });

  // تحديث حي لأرقام محاكي الـ HUD في الصفحة الرئيسية
  const fpsEl = document.getElementById('simFps');
  const tempEl = document.getElementById('simTemp');
  const ramEl = document.getElementById('simRam');
  if (fpsEl && tempEl && ramEl) {
    setInterval(() => {
      const fps = Math.floor(138 + Math.random() * 14);
      const temp = Math.floor(54 + Math.random() * 5);
      const ram = (4.1 + Math.random() * 0.4).toFixed(1);
      fpsEl.innerText = `${fps} FPS`;
      tempEl.innerText = `${temp}°C`;
      ramEl.innerText = `${ram} GB`;
    }, 2200);
  }
});