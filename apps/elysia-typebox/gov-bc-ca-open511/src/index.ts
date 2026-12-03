import { Elysia } from 'elysia'
import { areas } from './modules/areas'
import { events } from './modules/events'
import { jurisdiction } from './modules/jurisdiction'
import { jurisdictiongeography } from './modules/jurisdictiongeography'

export const app = new Elysia().use(areas).use(events).use(jurisdiction).use(jurisdictiongeography)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
