import { Hono } from 'hono'
import { getInventoryHandler } from '../routes'

export const inventoryHandler = new Hono().get(
  '/inventory',
  getInventoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
