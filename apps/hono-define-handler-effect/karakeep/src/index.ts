import { Hono } from 'hono'
import {
  adminHandler,
  assetsHandler,
  backupsHandler,
  bookmarksHandler,
  feedsHandler,
  highlightsHandler,
  listsHandler,
  tagsHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', assetsHandler)
  .route('/', backupsHandler)
  .route('/', bookmarksHandler)
  .route('/', feedsHandler)
  .route('/', highlightsHandler)
  .route('/', listsHandler)
  .route('/', tagsHandler)
  .route('/', usersHandler)

export default app
