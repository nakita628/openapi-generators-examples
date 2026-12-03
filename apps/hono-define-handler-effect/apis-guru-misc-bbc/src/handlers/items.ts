import { Hono } from 'hono'
import { getItemsHandler } from '../routes'

export const itemsHandler = new Hono().get(
  '/items',
  getItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
