import { Hono } from 'hono'
import {
  accountsHandler,
  anomaliesHandler,
  channelsHandler,
  costEstimationHandler,
  eventSourcesHandler,
  eventsHandler,
  feedbackHandler,
  insightsHandler,
  listLogAnomaliesHandler,
  monitoredResourcesHandler,
  organizationHandler,
  recommendationsHandler,
  resourceCollectionsHandler,
  serviceIntegrationsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', anomaliesHandler)
  .route('/', channelsHandler)
  .route('/', costEstimationHandler)
  .route('/', eventSourcesHandler)
  .route('/', eventsHandler)
  .route('/', feedbackHandler)
  .route('/', insightsHandler)
  .route('/', listLogAnomaliesHandler)
  .route('/', monitoredResourcesHandler)
  .route('/', organizationHandler)
  .route('/', recommendationsHandler)
  .route('/', resourceCollectionsHandler)
  .route('/', serviceIntegrationsHandler)

export default app
