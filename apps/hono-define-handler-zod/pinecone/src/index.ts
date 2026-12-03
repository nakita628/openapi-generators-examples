import { Hono } from 'hono'
import { backupsHandler, collectionsHandler, indexesHandler, restoreJobsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', backupsHandler)
  .route('/', collectionsHandler)
  .route('/', indexesHandler)
  .route('/', restoreJobsHandler)

export default app
