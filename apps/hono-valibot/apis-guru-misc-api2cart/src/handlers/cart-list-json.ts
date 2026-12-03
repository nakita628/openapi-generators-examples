import { Hono } from 'hono'

export const cartListJsonHandler = new Hono().get('/cart.list.json', (c) => { throw new Error('Not implemented') })
