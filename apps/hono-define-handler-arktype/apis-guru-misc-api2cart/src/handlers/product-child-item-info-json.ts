import { Hono } from 'hono'
import { getProductChildItemInfoJsonHandler } from '../routes'

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  getProductChildItemInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
