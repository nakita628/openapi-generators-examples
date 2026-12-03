import { Hono } from 'hono'
import { dataHandler, geometriesHandler, trafficHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', dataHandler)
  .route('/', geometriesHandler)
  .route('/', trafficHandler)

export default app
