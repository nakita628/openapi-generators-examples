import { Hono } from 'hono'
import { getRecentItemsHandler } from '../routes'

export const recentItemsHandler = new Hono().get(
  '/recent_items',
  getRecentItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
