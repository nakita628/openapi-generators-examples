import { Hono } from 'hono'
import { postProductOptionValueAddJsonHandler } from '../routes'

export const productOptionValueAddJsonHandler = new Hono().post(
  '/product.option.value.add.json',
  postProductOptionValueAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
