import { Hono } from 'hono'
import {
  rootHandler,
  analysesHandler,
  codereviewsHandler,
  issuesHandler,
  openapiHandler,
  operationsHandler,
  projectsHandler,
  queryjobsHandler,
  snapshotsHandler,
  systemHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', analysesHandler)
  .route('/', codereviewsHandler)
  .route('/', issuesHandler)
  .route('/', openapiHandler)
  .route('/', operationsHandler)
  .route('/', projectsHandler)
  .route('/', queryjobsHandler)
  .route('/', snapshotsHandler)
  .route('/', systemHandler)

export default app
