let change_position = 0
let set_position = 0
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        change_position += 1
        sb.setServoPosition(sb.servo(SBServo.ServoA), 0)
    } else {
        sb.setServoPosition(sb.servo(SBServo.ServoA), 100)
    }
})
basic.forever(function () {
    set_position = Math.constrain(0, 0, 100)
    sb.setServoPosition(sb.servo(SBServo.ServoA), set_position)
})
