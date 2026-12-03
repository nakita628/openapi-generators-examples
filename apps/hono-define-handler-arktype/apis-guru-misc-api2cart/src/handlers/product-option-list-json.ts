import { Hono } from 'hono'
import { getProductOptionListJsonHandler } from '../routes'

export const productOptionListJsonHandler = new Hono().get(
  '/product.option.list.json',
  getProductOptionListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
