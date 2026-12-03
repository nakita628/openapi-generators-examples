import { Hono } from 'hono'
import {
  clientHandler,
  domainHandler,
  fleetHandler,
  teamHandler,
  tenantHandler,
  userHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', clientHandler)
  .route('/', domainHandler)
  .route('/', fleetHandler)
  .route('/', teamHandler)
  .route('/', tenantHandler)
  .route('/', userHandler)

export default app
