import { Hono } from 'hono'
import {
  accountsHandler,
  actionTargetsHandler,
  administratorHandler,
  associationsHandler,
  associationsSecurityControlIdHandler,
  findingAggregatorHandler,
  findingsHandler,
  insightsHandler,
  invitationsHandler,
  masterHandler,
  membersHandler,
  organizationHandler,
  productSubscriptionsHandler,
  productsHandler,
  securityControlsHandler,
  standardsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', actionTargetsHandler)
  .route('/', administratorHandler)
  .route('/', associationsHandler)
  .route('/', associationsSecurityControlIdHandler)
  .route('/', findingAggregatorHandler)
  .route('/', findingsHandler)
  .route('/', insightsHandler)
  .route('/', invitationsHandler)
  .route('/', masterHandler)
  .route('/', membersHandler)
  .route('/', organizationHandler)
  .route('/', productSubscriptionsHandler)
  .route('/', productsHandler)
  .route('/', securityControlsHandler)
  .route('/', standardsHandler)
  .route('/', tagsHandler)

export default app
