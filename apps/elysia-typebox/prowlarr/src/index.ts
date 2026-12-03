import { Elysia } from 'elysia'
import { api } from './modules/api'
import { login } from './modules/login'
import { logout } from './modules/logout'
import { download } from './modules/download'
import { ping } from './modules/ping'
import { content } from './modules/content'
import { root } from './modules/root'

export const app = new Elysia()
  .use(api)
  .use(login)
  .use(logout)
  .use(download)
  .use(ping)
  .use(content)
  .use(root)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
