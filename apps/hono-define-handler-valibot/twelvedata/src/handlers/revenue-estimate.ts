import { Hono } from 'hono'
import { getRevenueEstimateHandler } from '../routes'

export const revenueEstimateHandler = new Hono().get(
  '/revenue_estimate',
  getRevenueEstimateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
