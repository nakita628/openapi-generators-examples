import { Hono } from 'hono'
import { putProductUpdateJsonHandler } from '../routes'

export const productUpdateJsonHandler = new Hono().put(
  '/product.update.json',
  putProductUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
