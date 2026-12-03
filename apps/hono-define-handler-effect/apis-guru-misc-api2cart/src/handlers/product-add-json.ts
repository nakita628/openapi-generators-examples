import { Hono } from 'hono'
import { postProductAddJsonHandler } from '../routes'

export const productAddJsonHandler = new Hono().post(
  '/product.add.json',
  postProductAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
