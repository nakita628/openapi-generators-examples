import { Hono } from 'hono'
import { orderHandler, paymentDisputeHandler, paymentDisputeSummaryHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', orderHandler)
  .route('/', paymentDisputeHandler)
  .route('/', paymentDisputeSummaryHandler)

export default app
