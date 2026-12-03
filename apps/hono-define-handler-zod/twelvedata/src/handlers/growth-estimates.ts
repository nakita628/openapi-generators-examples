import { Hono } from 'hono'
import { getGrowthEstimatesHandler } from '../routes'

export const growthEstimatesHandler = new Hono().get(
  '/growth_estimates',
  getGrowthEstimatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
