import { Hono } from 'hono'
import { putProductOptionValueUpdateJsonHandler } from '../routes'

export const productOptionValueUpdateJsonHandler = new Hono().put(
  '/product.option.value.update.json',
  putProductOptionValueUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
