import { Hono } from 'hono'
import {
  circuitsHandler,
  dcimHandler,
  extrasHandler,
  ipamHandler,
  statusHandler,
  tenancyHandler,
  usersHandler,
  virtualizationHandler,
  wirelessHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', circuitsHandler)
  .route('/', dcimHandler)
  .route('/', extrasHandler)
  .route('/', ipamHandler)
  .route('/', statusHandler)
  .route('/', tenancyHandler)
  .route('/', usersHandler)
  .route('/', virtualizationHandler)
  .route('/', wirelessHandler)

export default app
