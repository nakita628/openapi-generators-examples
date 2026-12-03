import { Hono } from 'hono'
import {
  attachmentHandler,
  keywordHandler,
  lawDataHandler,
  lawFileHandler,
  lawRevisionsHandler,
  lawsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', attachmentHandler)
  .route('/', keywordHandler)
  .route('/', lawDataHandler)
  .route('/', lawFileHandler)
  .route('/', lawRevisionsHandler)
  .route('/', lawsHandler)

export default app
