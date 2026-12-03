import { Hono } from 'hono'
import {
  appsHandler,
  binHandler,
  cqactionsHtmlHandler,
  crxHandler,
  etcHandler,
  intermediatePathHandler,
  libsHandler,
  pathHandler,
  systemHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', appsHandler)
  .route('/', binHandler)
  .route('/', cqactionsHtmlHandler)
  .route('/', crxHandler)
  .route('/', etcHandler)
  .route('/', libsHandler)
  .route('/', systemHandler)
  .route('/', intermediatePathHandler)
  .route('/', pathHandler)

export default app
