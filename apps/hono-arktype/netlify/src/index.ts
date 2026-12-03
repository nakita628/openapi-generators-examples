import { Hono } from 'hono'
import {
  accountIdHandler,
  accountSlugHandler,
  accountsHandler,
  agentRunnersHandler,
  aiGatewayHandler,
  apiHandler,
  billingHandler,
  buildsHandler,
  deployKeysHandler,
  deploysHandler,
  dnsZonesHandler,
  formsHandler,
  hooksHandler,
  oauthHandler,
  purgeHandler,
  servicesHandler,
  sitesHandler,
  submissionsHandler,
  userHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', agentRunnersHandler)
  .route('/', aiGatewayHandler)
  .route('/', apiHandler)
  .route('/', billingHandler)
  .route('/', buildsHandler)
  .route('/', deployKeysHandler)
  .route('/', deploysHandler)
  .route('/', dnsZonesHandler)
  .route('/', formsHandler)
  .route('/', hooksHandler)
  .route('/', oauthHandler)
  .route('/', purgeHandler)
  .route('/', servicesHandler)
  .route('/', sitesHandler)
  .route('/', submissionsHandler)
  .route('/', userHandler)
  .route('/', accountIdHandler)
  .route('/', accountSlugHandler)

export default app
