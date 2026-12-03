import { Hono } from 'hono'
import {
  createPermitHandler,
  disableHandler,
  disablePermitHandler,
  listRecurringDetailsHandler,
  notifyShopperHandler,
  scheduleAccountUpdaterHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', createPermitHandler)
  .route('/', disableHandler)
  .route('/', disablePermitHandler)
  .route('/', listRecurringDetailsHandler)
  .route('/', notifyShopperHandler)
  .route('/', scheduleAccountUpdaterHandler)

export default app
