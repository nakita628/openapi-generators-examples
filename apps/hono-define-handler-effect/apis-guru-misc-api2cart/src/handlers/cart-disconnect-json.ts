import { Hono } from 'hono'
import { getCartDisconnectJsonHandler } from '../routes'

export const cartDisconnectJsonHandler = new Hono().get(
  '/cart.disconnect.json',
  getCartDisconnectJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
