import { Hono } from 'hono'

export const cartMethodsJsonHandler = new Hono().get('/cart.methods.json', (c) => { throw new Error('Not implemented') })
