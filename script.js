 const outputDiv = document.getElementById('output');

    function generatePasswords() {
      const length = document.getElementById('length').value || 12;
      let count = document.getElementById('count').value || 1;
      if(count < 1) count = 1;
      if(count > 5) count = 5;

      const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+{}:"<>?|[];\',./`~';
      outputDiv.innerHTML = '';

      for(let i = 0; i < count; i++) {
        let password = '';
        for(let j = 0; j < length; j++) {
          password += chars[Math.floor(Math.random() * chars.length)];
        }
        const passEl = document.createElement('div');
        passEl.className = 'password-output';
        passEl.textContent = password;
        outputDiv.appendChild(passEl);
      }
    }

    function copyAll() {
      const passwords = Array.from(document.querySelectorAll('.password-output')).map(el => el.textContent).join('\n');
      navigator.clipboard.writeText(passwords);
      alert('Passwords copied to clipboard!');
    }

    function toggleTheme() {
      const body = document.body;
      body.classList.toggle('dark');
      body.classList.toggle('light');
    }