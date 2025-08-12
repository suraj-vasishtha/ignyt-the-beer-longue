// scripts.js

// Function for Order Now button
document.addEventListener('DOMContentLoaded', function() {
    const orderNowButton = document.querySelector('.btn');
    if (orderNowButton) {
        orderNowButton.addEventListener('click', function(event) {
            event.preventDefault();
            alert('Order Now ');
            // Add your order processing code here
        });
    }

    // Function for Login button
    const loginButton = document.querySelector('.login .submit_btn');
    if (loginButton) {
        loginButton.addEventListener('click', function(event) {
            event.preventDefault();
            // Get the email and password values
            const email = document.querySelector('input[type="email"]').value;
            const password = document.querySelector('input[type="password"]').value;
            alert(`Login Successfull`);
            // Add your login processing code here
        });
    }

    // Function for Signup button
    const signupButton = document.querySelector('.submit_btn');
    if (signupButton) {
        signupButton.addEventListener('click', function(event) {
            event.preventDefault();
            // Get the name, email, and password values
            const name = document.querySelector('input[placeholder="Name"]').value;
            const email = document.querySelector('input[type="email"]').value;
            const password = document.querySelector('input[type="password"]').value;
            alert(`Registered Successfully`);
            // Add your registration processing code here
        });
    }
    document.addEventListener("DOMContentLoaded", () => {
        const orderForm = document.getElementById("order-form");
    
        orderForm.addEventListener("submit", (event) => {
            event.preventDefault();
    
            const item = document.getElementById("item").value;
            const quantity = document.getElementById("quantity").value;
    
            if (item && quantity > 0) {
                // Process the order (e.g., send it to a server or display a confirmation)
                alert(`Order placed! Item: ${item}, Quantity: ${quantity}`);
                // You can add additional order processing logic here
            } else {
                alert("Please select an item and enter a valid quantity.");
            }
        });
    }); 
       
});
