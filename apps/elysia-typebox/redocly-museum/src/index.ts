import { Elysia } from 'elysia'
import { museumHours } from './modules/museumHours'
import { specialEvents } from './modules/specialEvents'
import { tickets } from './modules/tickets'
import { webhooks } from './modules/webhooks'

export const app = new Elysia().use(museumHours).use(specialEvents).use(tickets).use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
