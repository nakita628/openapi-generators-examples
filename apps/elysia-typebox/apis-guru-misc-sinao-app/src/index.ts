import { Elysia } from 'elysia'
import { apps } from './modules/apps'
import { changepassword } from './modules/changepassword'
import { login } from './modules/login'
import { logout } from './modules/logout'
import { me } from './modules/me'
import { ping } from './modules/ping'
import { refresh } from './modules/refresh'
import { register } from './modules/register'
import { sendpassword } from './modules/sendpassword'
import { services } from './modules/services'

export const app = new Elysia()
  .use(apps)
  .use(changepassword)
  .use(login)
  .use(logout)
  .use(me)
  .use(ping)
  .use(refresh)
  .use(register)
  .use(sendpassword)
  .use(services)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
