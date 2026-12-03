import { Hono } from 'hono'
import { getSharedItemsHandler } from '../routes'

export const sharedItemsHandler = new Hono().get(
  '/shared_items',
  getSharedItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
