import { initTRPC } from '@trpc/server'
import { channelsRouter } from './channels'
import { insightsRouter } from './insights'
import { accountsRouter } from './accounts'
import { anomaliesRouter } from './anomalies'
import { eventSourcesRouter } from './event-sources'
import { feedbackRouter } from './feedback'
import { organizationRouter } from './organization'
import { serviceIntegrationsRouter } from './service-integrations'
import { costEstimationRouter } from './cost-estimation'
import { resourceCollectionsRouter } from './resource-collections'
import { listLogAnomaliesRouter } from './list-log-anomalies'
import { eventsRouter } from './events'
import { monitoredResourcesRouter } from './monitored-resources'
import { recommendationsRouter } from './recommendations'

const t = initTRPC.create()

export const appRouter = t.router({
  channels: channelsRouter,
  insights: insightsRouter,
  accounts: accountsRouter,
  anomalies: anomaliesRouter,
  eventSources: eventSourcesRouter,
  feedback: feedbackRouter,
  organization: organizationRouter,
  serviceIntegrations: serviceIntegrationsRouter,
  costEstimation: costEstimationRouter,
  resourceCollections: resourceCollectionsRouter,
  listLogAnomalies: listLogAnomaliesRouter,
  events: eventsRouter,
  monitoredResources: monitoredResourcesRouter,
  recommendations: recommendationsRouter,
})
