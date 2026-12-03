import { Hono } from 'hono'
import { getItemTypesHandler } from '../routes'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  getItemTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
