import { Hono } from 'hono'
import {
  previewsHandler,
  processesHandler,
  projectsHandler,
  reportsHandler,
  resultsHandler,
  uploadsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', previewsHandler)
  .route('/', processesHandler)
  .route('/', projectsHandler)
  .route('/', reportsHandler)
  .route('/', resultsHandler)
  .route('/', uploadsHandler)

export default app
