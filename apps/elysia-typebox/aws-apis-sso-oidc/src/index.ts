import { Elysia } from 'elysia'
import { token } from './modules/token'
import { client } from './modules/client'
import { deviceAuthorization } from './modules/deviceAuthorization'

export const app = new Elysia().use(token).use(client).use(deviceAuthorization)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
