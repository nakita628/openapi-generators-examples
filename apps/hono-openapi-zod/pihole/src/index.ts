import { Hono } from 'hono'
import {
  actionHandler,
  authHandler,
  clientsHandler,
  clientsBatchDeleteHandler,
  configHandler,
  dhcpHandler,
  dnsHandler,
  docsHandler,
  domainsHandler,
  domainsBatchDeleteHandler,
  endpointsHandler,
  groupsHandler,
  groupsBatchDeleteHandler,
  historyHandler,
  infoHandler,
  listsHandler,
  listsBatchDeleteHandler,
  logsHandler,
  networkHandler,
  paddHandler,
  queriesHandler,
  searchHandler,
  statsHandler,
  teleporterHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actionHandler)
  .route('/', authHandler)
  .route('/', clientsHandler)
  .route('/', configHandler)
  .route('/', dhcpHandler)
  .route('/', dnsHandler)
  .route('/', docsHandler)
  .route('/', domainsHandler)
  .route('/', endpointsHandler)
  .route('/', groupsHandler)
  .route('/', historyHandler)
  .route('/', infoHandler)
  .route('/', listsHandler)
  .route('/', logsHandler)
  .route('/', networkHandler)
  .route('/', paddHandler)
  .route('/', queriesHandler)
  .route('/', searchHandler)
  .route('/', statsHandler)
  .route('/', teleporterHandler)
  .route('/', clientsBatchDeleteHandler)
  .route('/', domainsBatchDeleteHandler)
  .route('/', groupsBatchDeleteHandler)
  .route('/', listsBatchDeleteHandler)

export default app
