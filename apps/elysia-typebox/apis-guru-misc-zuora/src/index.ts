import { Elysia } from 'elysia'
import { chargeMetrics } from './modules/chargeMetrics'
import { events } from './modules/events'
import { notifications } from './modules/notifications'
import { oauth } from './modules/oauth'
import { objects } from './modules/objects'
import { query } from './modules/query'
import { settings } from './modules/settings'
import { v1 } from './modules/v1'
import { workflows } from './modules/workflows'

export const app = new Elysia()
  .use(chargeMetrics)
  .use(events)
  .use(notifications)
  .use(oauth)
  .use(objects)
  .use(query)
  .use(settings)
  .use(v1)
  .use(workflows)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
