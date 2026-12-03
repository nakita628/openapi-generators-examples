import { Hono } from 'hono'
import { getRegionDailySalesHandler } from '../routes'

export const regionDailySalesHandler = new Hono().get(
  '/regionDailySales',
  getRegionDailySalesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
