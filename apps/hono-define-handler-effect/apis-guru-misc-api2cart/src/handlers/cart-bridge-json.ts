import { Hono } from 'hono'
import { getCartBridgeJsonHandler } from '../routes'

export const cartBridgeJsonHandler = new Hono().get(
  '/cart.bridge.json',
  getCartBridgeJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
