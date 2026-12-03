import { Hono } from 'hono'

export const shippingHandler = new Hono()
  .get('/shipping/providers', (c) => { throw new Error('Not implemented') })
  .get('/shipping/regions', (c) => { throw new Error('Not implemented') })
