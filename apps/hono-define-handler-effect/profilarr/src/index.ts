import { Hono } from 'hono'
import {
  announcementsHandler,
  arrHandler,
  backupsHandler,
  databasesHandler,
  healthHandler,
  jobsHandler,
  openapiJsonHandler,
  statusHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', announcementsHandler)
  .route('/', arrHandler)
  .route('/', backupsHandler)
  .route('/', databasesHandler)
  .route('/', healthHandler)
  .route('/', jobsHandler)
  .route('/', openapiJsonHandler)
  .route('/', statusHandler)

export default app
