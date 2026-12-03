import { Hono } from 'hono'
import { getInventoryCoverageHandler } from '../routes'

export const inventoryCoverageHandler = new Hono().get(
  '/inventory_coverage',
  getInventoryCoverageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
