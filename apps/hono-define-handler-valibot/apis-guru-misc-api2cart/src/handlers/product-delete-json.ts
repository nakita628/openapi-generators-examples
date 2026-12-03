import { Hono } from 'hono'
import { deleteProductDeleteJsonHandler } from '../routes'

export const productDeleteJsonHandler = new Hono().delete(
  '/product.delete.json',
  deleteProductDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
