import { Hono } from 'hono'
import {
  webhooksHandler,
  apiKeysHandler,
  audiencesHandler,
  automationsHandler,
  broadcastsHandler,
  contactPropertiesHandler,
  contactsHandler,
  domainsHandler,
  emailsHandler,
  eventsHandler,
  inboxesHandler,
  logsHandler,
  oauthHandler,
  segmentsHandler,
  suppressionsHandler,
  templatesHandler,
  topicsHandler,
  usageHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', webhooksHandler)
  .route('/', apiKeysHandler)
  .route('/', audiencesHandler)
  .route('/', automationsHandler)
  .route('/', broadcastsHandler)
  .route('/', contactPropertiesHandler)
  .route('/', contactsHandler)
  .route('/', domainsHandler)
  .route('/', emailsHandler)
  .route('/', eventsHandler)
  .route('/', inboxesHandler)
  .route('/', logsHandler)
  .route('/', oauthHandler)
  .route('/', segmentsHandler)
  .route('/', suppressionsHandler)
  .route('/', templatesHandler)
  .route('/', topicsHandler)
  .route('/', usageHandler)

export default app
