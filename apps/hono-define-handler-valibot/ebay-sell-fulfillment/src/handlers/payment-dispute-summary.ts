import { Hono } from 'hono'
import { getPaymentDisputeSummaryHandler } from '../routes'

export const paymentDisputeSummaryHandler = new Hono().get(
  '/payment_dispute_summary',
  getPaymentDisputeSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
