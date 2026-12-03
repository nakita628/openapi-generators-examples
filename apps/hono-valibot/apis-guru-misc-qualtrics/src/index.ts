import { Hono } from 'hono'
import {
  directoriesHandler,
  distributionsHandler,
  eventsubscriptionsHandler,
  surveyDefinitionsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', directoriesHandler)
  .route('/', distributionsHandler)
  .route('/', eventsubscriptionsHandler)
  .route('/', surveyDefinitionsHandler)

export default app
