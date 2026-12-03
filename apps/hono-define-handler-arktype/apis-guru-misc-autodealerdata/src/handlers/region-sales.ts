import { Hono } from 'hono'
import { getRegionSalesHandler } from '../routes'

export const regionSalesHandler = new Hono().get(
  '/regionSales',
  getRegionSalesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
