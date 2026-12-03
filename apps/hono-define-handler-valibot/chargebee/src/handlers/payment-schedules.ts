import { Hono } from 'hono'
import { getPaymentSchedulesHandler } from '../routes'

export const paymentSchedulesHandler = new Hono().get(
  '/payment_schedules',
  getPaymentSchedulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
