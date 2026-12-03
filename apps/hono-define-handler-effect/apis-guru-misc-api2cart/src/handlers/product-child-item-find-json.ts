import { Hono } from 'hono'
import { getProductChildItemFindJsonHandler } from '../routes'

export const productChildItemFindJsonHandler = new Hono().get(
  '/product.child_item.find.json',
  getProductChildItemFindJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
