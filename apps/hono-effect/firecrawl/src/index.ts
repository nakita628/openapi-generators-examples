import { Hono } from 'hono'
import {
  agentHandler,
  batchHandler,
  crawlHandler,
  extractHandler,
  feedbackHandler,
  interactHandler,
  mapHandler,
  monitorHandler,
  parseHandler,
  scrapeHandler,
  searchHandler,
  supportHandler,
  teamHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', agentHandler)
  .route('/', batchHandler)
  .route('/', crawlHandler)
  .route('/', extractHandler)
  .route('/', feedbackHandler)
  .route('/', interactHandler)
  .route('/', mapHandler)
  .route('/', monitorHandler)
  .route('/', parseHandler)
  .route('/', scrapeHandler)
  .route('/', searchHandler)
  .route('/', supportHandler)
  .route('/', teamHandler)

export default app
