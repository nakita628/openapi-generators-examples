import { Hono } from 'hono'
import {
  _20200301Handler,
  accessPoliciesHandler,
  assetModelsHandler,
  assetsHandler,
  configurationHandler,
  dashboardsHandler,
  dashboardsProjectIdHandler,
  jobsHandler,
  loggingHandler,
  portalsHandler,
  projectsHandler,
  projectsPortalIdHandler,
  propertiesHandler,
  tagsResourceArnHandler,
  tagsResourceArnTagKeysHandler,
  timeseriesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', _20200301Handler)
  .route('/', accessPoliciesHandler)
  .route('/', assetModelsHandler)
  .route('/', assetsHandler)
  .route('/', configurationHandler)
  .route('/', dashboardsHandler)
  .route('/', dashboardsProjectIdHandler)
  .route('/', jobsHandler)
  .route('/', loggingHandler)
  .route('/', portalsHandler)
  .route('/', projectsHandler)
  .route('/', projectsPortalIdHandler)
  .route('/', propertiesHandler)
  .route('/', tagsResourceArnHandler)
  .route('/', tagsResourceArnTagKeysHandler)
  .route('/', timeseriesHandler)

export default app
