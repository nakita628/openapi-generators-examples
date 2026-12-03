import { Hono } from 'hono'
import { getCartListJsonHandler } from '../routes'

export const cartListJsonHandler = new Hono().get(
  '/cart.list.json',
  getCartListJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
