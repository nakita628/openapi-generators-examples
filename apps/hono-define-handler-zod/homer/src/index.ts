import { Hono } from 'hono'
import {
  advancedHandler,
  agentsHandler,
  aliasesHandler,
  authHandler,
  authTokensHandler,
  dashboardsHandler,
  dbHandler,
  exportsHandler,
  hepsubsHandler,
  importsHandler,
  integrationsHandler,
  ipaliasesHandler,
  logsHandler,
  mappingsHandler,
  meHandler,
  messagesHandler,
  modulesHandler,
  openapiJsonHandler,
  scriptsHandler,
  statisticsHandler,
  streamHandler,
  transactionsHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', advancedHandler)
  .route('/', agentsHandler)
  .route('/', aliasesHandler)
  .route('/', authHandler)
  .route('/', authTokensHandler)
  .route('/', dashboardsHandler)
  .route('/', dbHandler)
  .route('/', exportsHandler)
  .route('/', hepsubsHandler)
  .route('/', importsHandler)
  .route('/', integrationsHandler)
  .route('/', ipaliasesHandler)
  .route('/', logsHandler)
  .route('/', mappingsHandler)
  .route('/', meHandler)
  .route('/', messagesHandler)
  .route('/', modulesHandler)
  .route('/', openapiJsonHandler)
  .route('/', scriptsHandler)
  .route('/', statisticsHandler)
  .route('/', streamHandler)
  .route('/', transactionsHandler)
  .route('/', usersHandler)

export default app
