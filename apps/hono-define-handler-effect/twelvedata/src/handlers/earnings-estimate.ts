import { Hono } from 'hono'
import { getEarningsEstimateHandler } from '../routes'

export const earningsEstimateHandler = new Hono().get(
  '/earnings_estimate',
  getEarningsEstimateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
