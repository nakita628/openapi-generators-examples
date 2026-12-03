import { Elysia } from 'elysia'
import { events } from './modules/events'
import { items } from './modules/items'
import { users } from './modules/users'

export const app = new Elysia().use(events).use(items).use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
