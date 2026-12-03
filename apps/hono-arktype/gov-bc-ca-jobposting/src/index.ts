import { Hono } from 'hono'
import {
  industriesHandler,
  jobTypesHandler,
  jobsHandler,
  majorProjectsHandler,
  regionsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', industriesHandler)
  .route('/', jobTypesHandler)
  .route('/', jobsHandler)
  .route('/', majorProjectsHandler)
  .route('/', regionsHandler)

export default app
