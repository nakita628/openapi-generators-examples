import { Hono } from 'hono'
import {
  adminHandler,
  analystDataHandler,
  attributesHandler,
  authKeysHandler,
  collectionsHandler,
  eventReportsHandler,
  eventsHandler,
  feedsHandler,
  galaxiesHandler,
  galaxyClustersHandler,
  noticelistsHandler,
  objectsHandler,
  organisationsHandler,
  serversHandler,
  sharingGroupBlueprintsHandler,
  sharingGroupsHandler,
  sightingsHandler,
  tagsHandler,
  taxonomiesHandler,
  userSettingsHandler,
  usersHandler,
  warninglistsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', analystDataHandler)
  .route('/', attributesHandler)
  .route('/', authKeysHandler)
  .route('/', collectionsHandler)
  .route('/', eventReportsHandler)
  .route('/', eventsHandler)
  .route('/', feedsHandler)
  .route('/', galaxiesHandler)
  .route('/', galaxyClustersHandler)
  .route('/', noticelistsHandler)
  .route('/', objectsHandler)
  .route('/', organisationsHandler)
  .route('/', serversHandler)
  .route('/', sharingGroupBlueprintsHandler)
  .route('/', sharingGroupsHandler)
  .route('/', sightingsHandler)
  .route('/', tagsHandler)
  .route('/', taxonomiesHandler)
  .route('/', userSettingsHandler)
  .route('/', usersHandler)
  .route('/', warninglistsHandler)

export default app
