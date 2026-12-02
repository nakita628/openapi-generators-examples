import { Hono } from 'hono'
import {
  deliverySlipsHandler,
  invoicesHandler,
  paymentNoticesHandler,
  purchaseOrdersHandler,
  quotationsHandler,
  receiptsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', deliverySlipsHandler)
  .route('/', invoicesHandler)
  .route('/', paymentNoticesHandler)
  .route('/', purchaseOrdersHandler)
  .route('/', quotationsHandler)
  .route('/', receiptsHandler)

export default app
