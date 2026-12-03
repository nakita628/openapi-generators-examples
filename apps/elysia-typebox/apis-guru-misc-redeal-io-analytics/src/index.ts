import { Elysia } from 'elysia'
import { events } from './modules/events'

export const app = new Elysia().use(events)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
