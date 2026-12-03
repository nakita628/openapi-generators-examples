import { Hono } from 'hono'
import { getCloudCostHandler } from '../routes'

export const cloudCostHandler = new Hono().get(
  '/cloudCost',
  getCloudCostHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
