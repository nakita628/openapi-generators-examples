import { Hono } from 'hono'
import {
  applicationHandler,
  authorizeHandler,
  eventsHandler,
  githubHandler,
  logsHandler,
  logsSocketHandler,
  newsfeedsHandler,
  notificationsHandler,
  oauthHandler,
  openapiHandler,
  openapiTypeHandler,
  organisationsHandler,
  passwordForgottenHandler,
  paymentsHandler,
  productsHandler,
  selfHandler,
  summaryHandler,
  usersHandler,
  v2Handler,
  v3Handler,
  v4Handler,
  vendorHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', applicationHandler)
  .route('/', authorizeHandler)
  .route('/', eventsHandler)
  .route('/', githubHandler)
  .route('/', logsHandler)
  .route('/', logsSocketHandler)
  .route('/', newsfeedsHandler)
  .route('/', notificationsHandler)
  .route('/', oauthHandler)
  .route('/', openapiHandler)
  .route('/', organisationsHandler)
  .route('/', passwordForgottenHandler)
  .route('/', paymentsHandler)
  .route('/', productsHandler)
  .route('/', selfHandler)
  .route('/', summaryHandler)
  .route('/', usersHandler)
  .route('/', v2Handler)
  .route('/', v3Handler)
  .route('/', v4Handler)
  .route('/', vendorHandler)
  .route('/', openapiTypeHandler)

export default app
