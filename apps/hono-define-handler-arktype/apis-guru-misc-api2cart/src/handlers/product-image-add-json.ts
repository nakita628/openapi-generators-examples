import { Hono } from 'hono'
import { postProductImageAddJsonHandler } from '../routes'

export const productImageAddJsonHandler = new Hono().post(
  '/product.image.add.json',
  postProductImageAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
