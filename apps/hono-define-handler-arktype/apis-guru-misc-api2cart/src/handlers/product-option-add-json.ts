import { Hono } from 'hono'
import { postProductOptionAddJsonHandler } from '../routes'

export const productOptionAddJsonHandler = new Hono().post(
  '/product.option.add.json',
  postProductOptionAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
