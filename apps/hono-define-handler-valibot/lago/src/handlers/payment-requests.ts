import { Hono } from 'hono'
import {
  getPaymentRequestsHandler,
  postPaymentRequestsHandler,
  getPaymentRequestsLagoIdHandler,
} from '../routes'

export const paymentRequestsHandler = new Hono()
  .get(
    '/payment_requests',
    getPaymentRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_requests',
    postPaymentRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_requests/:lago_id',
    getPaymentRequestsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
