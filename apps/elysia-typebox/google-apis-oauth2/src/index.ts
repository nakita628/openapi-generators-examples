import { Elysia } from 'elysia'
import { oauth2 } from './modules/oauth2'
import { userinfo } from './modules/userinfo'

export const app = new Elysia().use(oauth2).use(userinfo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
