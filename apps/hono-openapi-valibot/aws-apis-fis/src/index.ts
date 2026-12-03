import { Hono } from 'hono'
import {
  actionsHandler,
  experimentTemplatesHandler,
  experimentsHandler,
  tagsHandler,
  targetResourceTypesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actionsHandler)
  .route('/', experimentTemplatesHandler)
  .route('/', experimentsHandler)
  .route('/', tagsHandler)
  .route('/', targetResourceTypesHandler)

export default app
