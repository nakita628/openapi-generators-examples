import { Hono } from 'hono'
import { getPriceguideIdTransactionsSummaryHandler } from '../routes'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  getPriceguideIdTransactionsSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
