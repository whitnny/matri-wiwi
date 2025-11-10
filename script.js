  // ======== Lógica JavaScript ========

        let contador = 1;
        const form = document.getElementById('formMatricula');
        const tabla = document.getElementById('tablaMatriculas').querySelector('tbody');
        const mensaje = document.getElementById('mensaje');

        document.getElementById('btnMatricular').addEventListener('click', () => {
            mensaje.textContent = ""; // Limpia mensajes previos

            const nombre = document.getElementById('nombre').value.trim();
            const cedula = document.getElementById('cedula').value.trim();
            const grado = document.getElementById('grado').value;
            const encargado = document.getElementById('encargado').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const seccion = document.querySelector('input[name="seccion"]:checked');

            // Validación obligatoria
            if (!nombre || !cedula || !grado || !encargado || !telefono || !seccion) {
                mensaje.textContent = "Por favor, complete todos los campos obligatorios (*).";
                return;
            }

            // Agregar fila a la tabla sin recargar
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${contador++}</td>
                <td>${nombre}</td>
                <td>${cedula}</td>
                <td>${grado}</td>
                <td>${encargado}</td>
                <td>${telefono}</td>
                <td>${correo}</td>
                <td>${seccion.value}</td>
            `;

            tabla.appendChild(fila);
            form.reset();
        });









        