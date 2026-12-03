import { Elysia } from 'elysia'
import { api } from './modules/api'
import { login } from './modules/login'
import { resetPassword } from './modules/resetPassword'
import { logout } from './modules/logout'
import { feed } from './modules/feed'
import { ping } from './modules/ping'
import { loggedout } from './modules/loggedout'
import { content } from './modules/content'
import { root } from './modules/root'

export const app = new Elysia()
  .use(api)
  .use(login)
  .use(resetPassword)
  .use(logout)
  .use(feed)
  .use(ping)
  .use(loggedout)
  .use(content)
  .use(root)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
