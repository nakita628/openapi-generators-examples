import { Hono } from 'hono'
import {
  apiHandler,
  healthHandler,
  internalHandler,
  tunnelauthHandler,
  warmupHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', healthHandler)
  .route('/', internalHandler)
  .route('/', tunnelauthHandler)
  .route('/', warmupHandler)

export default app
