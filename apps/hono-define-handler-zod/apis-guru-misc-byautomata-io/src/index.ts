import { Hono } from 'hono'
import {
  contentproSearchHandler,
  contentproSimilarTextHandler,
  searchHandler,
  similarHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', contentproSearchHandler)
  .route('/', contentproSimilarTextHandler)
  .route('/', searchHandler)
  .route('/', similarHandler)

export default app
