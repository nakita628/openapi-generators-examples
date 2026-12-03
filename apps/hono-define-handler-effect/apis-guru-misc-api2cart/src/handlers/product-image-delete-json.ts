import { Hono } from 'hono'
import { deleteProductImageDeleteJsonHandler } from '../routes'

export const productImageDeleteJsonHandler = new Hono().delete(
  '/product.image.delete.json',
  deleteProductImageDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
