import { Hono } from 'hono'
import { getHubItemsHandler } from '../routes'

export const hubItemsHandler = new Hono().get(
  '/hub_items',
  getHubItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
