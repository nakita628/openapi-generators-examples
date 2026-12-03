import { Hono } from 'hono'
import { getCartInfoJsonHandler } from '../routes'

export const cartInfoJsonHandler = new Hono().get(
  '/cart.info.json',
  getCartInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
