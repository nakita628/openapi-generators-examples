import { Hono } from 'hono'
import { getPaymentReceiptsHandler, getPaymentReceiptsLagoIdHandler } from '../routes'

export const paymentReceiptsHandler = new Hono()
  .get(
    '/payment_receipts',
    getPaymentReceiptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_receipts/:lago_id',
    getPaymentReceiptsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
