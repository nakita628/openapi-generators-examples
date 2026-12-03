import { Elysia } from 'elysia'
import { token } from './modules/token'
import { webresource } from './modules/webresource'

export const app = new Elysia().use(token).use(webresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
