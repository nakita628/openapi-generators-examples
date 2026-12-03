import { Hono } from 'hono'
import { cargoHandler, offersHandler, operationsHandler, referencesHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', cargoHandler)
  .route('/', offersHandler)
  .route('/', operationsHandler)
  .route('/', referencesHandler)

export default app
