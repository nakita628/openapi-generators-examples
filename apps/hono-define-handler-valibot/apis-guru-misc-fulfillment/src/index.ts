import { Hono } from 'hono'
import {
  accountingHandler,
  inventoryHandler,
  oauthHandler,
  ordersHandler,
  returnsHandler,
  trackHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountingHandler)
  .route('/', inventoryHandler)
  .route('/', oauthHandler)
  .route('/', ordersHandler)
  .route('/', returnsHandler)
  .route('/', trackHandler)
  .route('/', usersHandler)

export default app
