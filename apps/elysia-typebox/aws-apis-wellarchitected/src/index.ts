import { Elysia } from 'elysia'
import { workloads } from './modules/workloads'
import { lenses } from './modules/lenses'
import { consolidatedreportFormat } from './modules/consolidatedreportFormat'
import { importlens } from './modules/importlens'
import { notifications } from './modules/notifications'
import { shareinvitations } from './modules/shareinvitations'
import { tags } from './modules/tags'
import { workloadssummaries } from './modules/workloadssummaries'
import { globalSettings } from './modules/globalSettings'

export const app = new Elysia()
  .use(workloads)
  .use(lenses)
  .use(consolidatedreportFormat)
  .use(importlens)
  .use(notifications)
  .use(shareinvitations)
  .use(tags)
  .use(workloadssummaries)
  .use(globalSettings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
