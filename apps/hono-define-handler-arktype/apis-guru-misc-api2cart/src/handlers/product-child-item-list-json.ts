import { Hono } from 'hono'
import { getProductChildItemListJsonHandler } from '../routes'

export const productChildItemListJsonHandler = new Hono().get(
  '/product.child_item.list.json',
  getProductChildItemListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
