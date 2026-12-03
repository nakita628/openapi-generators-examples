import { Hono } from 'hono'
import {
  accountHandler,
  assessmentFrameworkShareRequestsHandler,
  assessmentFrameworkShareRequestsRequestTypeHandler,
  assessmentFrameworksHandler,
  assessmentFrameworksFrameworkTypeHandler,
  assessmentReportsHandler,
  assessmentsHandler,
  controlsHandler,
  controlsControlTypeHandler,
  dataSourceKeywordsSourceHandler,
  delegationsHandler,
  insightsHandler,
  notificationsHandler,
  servicesHandler,
  settingsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', assessmentFrameworkShareRequestsHandler)
  .route('/', assessmentFrameworkShareRequestsRequestTypeHandler)
  .route('/', assessmentFrameworksHandler)
  .route('/', assessmentFrameworksFrameworkTypeHandler)
  .route('/', assessmentReportsHandler)
  .route('/', assessmentsHandler)
  .route('/', controlsHandler)
  .route('/', controlsControlTypeHandler)
  .route('/', dataSourceKeywordsSourceHandler)
  .route('/', delegationsHandler)
  .route('/', insightsHandler)
  .route('/', notificationsHandler)
  .route('/', servicesHandler)
  .route('/', settingsHandler)
  .route('/', tagsHandler)

export default app
