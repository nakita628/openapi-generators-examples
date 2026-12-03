import { Elysia } from 'elysia'
import { changepassword } from './modules/changepassword'
import { login } from './modules/login'
import { logout } from './modules/logout'
import { requestpasswordreset } from './modules/requestpasswordreset'
import { signin } from './modules/signin'
import { signins } from './modules/signins'
import { user } from './modules/user'
import { users } from './modules/users'
import { verifypasswordchange } from './modules/verifypasswordchange'

export const app = new Elysia()
  .use(changepassword)
  .use(login)
  .use(logout)
  .use(requestpasswordreset)
  .use(signin)
  .use(signins)
  .use(user)
  .use(users)
  .use(verifypasswordchange)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
