import { Hono } from 'hono'
import {
  rootHandler,
  accountHandler,
  accountsHandler,
  archivesHandler,
  eventTypesHandler,
  eventsHandler,
  healthHandler,
  imagesHandler,
  importHandler,
  importsHandler,
  oauthHandler,
  policiesHandler,
  queryHandler,
  registriesHandler,
  repositoriesHandler,
  statusHandler,
  subscriptionsHandler,
  summariesHandler,
  systemHandler,
  userHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', accountHandler)
  .route('/', accountsHandler)
  .route('/', archivesHandler)
  .route('/', eventTypesHandler)
  .route('/', eventsHandler)
  .route('/', healthHandler)
  .route('/', imagesHandler)
  .route('/', importHandler)
  .route('/', importsHandler)
  .route('/', oauthHandler)
  .route('/', policiesHandler)
  .route('/', queryHandler)
  .route('/', registriesHandler)
  .route('/', repositoriesHandler)
  .route('/', statusHandler)
  .route('/', subscriptionsHandler)
  .route('/', summariesHandler)
  .route('/', systemHandler)
  .route('/', userHandler)
  .route('/', versionHandler)

export default app
