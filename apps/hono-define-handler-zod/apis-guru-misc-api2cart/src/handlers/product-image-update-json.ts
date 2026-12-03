import { Hono } from 'hono'
import { putProductImageUpdateJsonHandler } from '../routes'

export const productImageUpdateJsonHandler = new Hono().put(
  '/product.image.update.json',
  putProductImageUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
