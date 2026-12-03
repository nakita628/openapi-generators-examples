import { Hono } from 'hono'

export const cartBridgeJsonHandler = new Hono().get('/cart.bridge.json', (c) => { throw new Error('Not implemented') })
