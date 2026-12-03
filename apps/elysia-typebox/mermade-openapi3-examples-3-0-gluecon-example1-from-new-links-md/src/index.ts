import { Elysia } from 'elysia'
import { users } from './modules/users'

export const app = new Elysia().use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
