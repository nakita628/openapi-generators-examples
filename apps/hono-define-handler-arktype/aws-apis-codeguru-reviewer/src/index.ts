import { Hono } from 'hono'
import {
  associationsHandler,
  codereviewsHandler,
  codereviewsTypeHandler,
  feedbackHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', associationsHandler)
  .route('/', codereviewsHandler)
  .route('/', codereviewsTypeHandler)
  .route('/', feedbackHandler)
  .route('/', tagsHandler)

export default app
