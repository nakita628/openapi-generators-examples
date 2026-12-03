import { Elysia } from 'elysia'
import { userExtensions } from './modules/userExtensions'

export const app = new Elysia().use(userExtensions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
