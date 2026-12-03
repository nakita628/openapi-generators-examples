import { Elysia } from 'elysia'
import { eventNotifications } from './modules/eventNotifications'

export const app = new Elysia().use(eventNotifications)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
