import { Elysia } from 'elysia'
import { conversations } from './modules/conversations'
import { legs } from './modules/legs'
import { users } from './modules/users'

export const app = new Elysia().use(conversations).use(legs).use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
