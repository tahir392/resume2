
$(document).ready(function() {

    $("#contactForm").submit(function(e) {
        e.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let message = $("#message").val();

        if(name && email && message) {
            $("#result").html(
                "Thank you " + name +
                "! Form submitted successfully."
            );

            $("#contactForm")[0].reset();
        }
    });

});
