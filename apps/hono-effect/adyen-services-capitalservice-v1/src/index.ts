import { Hono } from 'hono'
import {
  dynamicOffersHandler,
  grantAccountsHandler,
  grantOffersHandler,
  grantsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', dynamicOffersHandler)
  .route('/', grantAccountsHandler)
  .route('/', grantOffersHandler)
  .route('/', grantsHandler)

export default app
