import { Elysia } from 'elysia'
import { dealItem } from './modules/dealItem'
import { event } from './modules/event'
import { eventItem } from './modules/eventItem'

export const app = new Elysia().use(dealItem).use(event).use(eventItem)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
