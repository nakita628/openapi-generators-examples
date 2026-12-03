import { Hono } from 'hono'
import { museumHoursHandler, specialEventsHandler, ticketsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', museumHoursHandler)
  .route('/', specialEventsHandler)
  .route('/', ticketsHandler)

export default app
