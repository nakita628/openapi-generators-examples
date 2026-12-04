import { Hono } from 'hono'
import {
  adminHandler,
  adminsHandler,
  apikeysHandler,
  connectionsHandler,
  defenderHandler,
  dumpdataHandler,
  eventactionsHandler,
  eventrulesHandler,
  eventsHandler,
  foldersHandler,
  groupsHandler,
  healthzHandler,
  iplistsHandler,
  loaddataHandler,
  logoutHandler,
  quotasHandler,
  retentionHandler,
  rolesHandler,
  sharesHandler,
  statusHandler,
  tokenHandler,
  userHandler,
  usersHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', adminsHandler)
  .route('/', apikeysHandler)
  .route('/', connectionsHandler)
  .route('/', defenderHandler)
  .route('/', dumpdataHandler)
  .route('/', eventactionsHandler)
  .route('/', eventrulesHandler)
  .route('/', eventsHandler)
  .route('/', foldersHandler)
  .route('/', groupsHandler)
  .route('/', healthzHandler)
  .route('/', iplistsHandler)
  .route('/', loaddataHandler)
  .route('/', logoutHandler)
  .route('/', quotasHandler)
  .route('/', retentionHandler)
  .route('/', rolesHandler)
  .route('/', sharesHandler)
  .route('/', statusHandler)
  .route('/', tokenHandler)
  .route('/', userHandler)
  .route('/', usersHandler)
  .route('/', versionHandler)

export default app
