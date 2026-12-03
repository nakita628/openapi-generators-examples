import { Elysia } from 'elysia'
import { channels } from './modules/channels'
import { insights } from './modules/insights'
import { accounts } from './modules/accounts'
import { anomalies } from './modules/anomalies'
import { eventSources } from './modules/eventSources'
import { feedback } from './modules/feedback'
import { organization } from './modules/organization'
import { serviceIntegrations } from './modules/serviceIntegrations'
import { costEstimation } from './modules/costEstimation'
import { resourceCollections } from './modules/resourceCollections'
import { listLogAnomalies } from './modules/listLogAnomalies'
import { events } from './modules/events'
import { monitoredresources } from './modules/monitoredresources'
import { recommendations } from './modules/recommendations'

export const app = new Elysia()
  .use(channels)
  .use(insights)
  .use(accounts)
  .use(anomalies)
  .use(eventSources)
  .use(feedback)
  .use(organization)
  .use(serviceIntegrations)
  .use(costEstimation)
  .use(resourceCollections)
  .use(listLogAnomalies)
  .use(events)
  .use(monitoredresources)
  .use(recommendations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
