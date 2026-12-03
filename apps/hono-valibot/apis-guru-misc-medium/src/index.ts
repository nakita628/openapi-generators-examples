import { Hono } from 'hono'
import {
  rootHandler,
  articleHandler,
  latestpostsHandler,
  listHandler,
  publicationHandler,
  relatedTagsHandler,
  searchHandler,
  topWriterHandler,
  topfeedsHandler,
  userHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', articleHandler)
  .route('/', latestpostsHandler)
  .route('/', listHandler)
  .route('/', publicationHandler)
  .route('/', relatedTagsHandler)
  .route('/', searchHandler)
  .route('/', topWriterHandler)
  .route('/', topfeedsHandler)
  .route('/', userHandler)

export default app
