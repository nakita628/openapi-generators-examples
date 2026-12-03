import { Hono } from 'hono'
import { countryHandler, helpHandler, reportHandler, totalsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', countryHandler)
  .route('/', helpHandler)
  .route('/', reportHandler)
  .route('/', totalsHandler)

export default app
