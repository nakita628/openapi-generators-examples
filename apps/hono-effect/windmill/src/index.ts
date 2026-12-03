import { Hono } from 'hono'
import {
  agentWorkersHandler,
  appsHandler,
  appsUHandler,
  authHandler,
  clientIpHandler,
  concurrencyGroupsHandler,
  configsHandler,
  docsHandler,
  eeLicenseHandler,
  embeddingsHandler,
  flowsHandler,
  githubAppHandler,
  groupsHandler,
  healthHandler,
  indexerHandler,
  integrationsHandler,
  jobsHandler,
  mcpHandler,
  minKeepAliveVersionHandler,
  nativeTriggersHandler,
  oauthHandler,
  oidcHandler,
  openapiYamlHandler,
  samlHandler,
  schedulesHandler,
  scriptsHandler,
  scriptsUHandler,
  serviceLogsHandler,
  settingsHandler,
  settingsUHandler,
  srchHandler,
  teamsHandler,
  tokensHandler,
  uptodateHandler,
  usersHandler,
  versionHandler,
  wHandler,
  wellKnownHandler,
  workersHandler,
  workspacesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', agentWorkersHandler)
  .route('/', appsHandler)
  .route('/', appsUHandler)
  .route('/', authHandler)
  .route('/', clientIpHandler)
  .route('/', concurrencyGroupsHandler)
  .route('/', configsHandler)
  .route('/', docsHandler)
  .route('/', eeLicenseHandler)
  .route('/', embeddingsHandler)
  .route('/', flowsHandler)
  .route('/', githubAppHandler)
  .route('/', groupsHandler)
  .route('/', healthHandler)
  .route('/', indexerHandler)
  .route('/', integrationsHandler)
  .route('/', jobsHandler)
  .route('/', mcpHandler)
  .route('/', minKeepAliveVersionHandler)
  .route('/', nativeTriggersHandler)
  .route('/', oauthHandler)
  .route('/', oidcHandler)
  .route('/', openapiYamlHandler)
  .route('/', samlHandler)
  .route('/', schedulesHandler)
  .route('/', scriptsHandler)
  .route('/', scriptsUHandler)
  .route('/', serviceLogsHandler)
  .route('/', settingsHandler)
  .route('/', settingsUHandler)
  .route('/', srchHandler)
  .route('/', teamsHandler)
  .route('/', tokensHandler)
  .route('/', uptodateHandler)
  .route('/', usersHandler)
  .route('/', versionHandler)
  .route('/', wHandler)
  .route('/', wellKnownHandler)
  .route('/', workersHandler)
  .route('/', workspacesHandler)

export default app
