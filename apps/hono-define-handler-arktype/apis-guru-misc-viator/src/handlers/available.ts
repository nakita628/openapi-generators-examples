import { Hono } from 'hono'
import { postAvailableProductsHandler } from '../routes'

export const availableHandler = new Hono().post(
  '/available/products',
  postAvailableProductsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
