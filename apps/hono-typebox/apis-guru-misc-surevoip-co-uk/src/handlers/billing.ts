import { Hono } from 'hono'

export const billingHandler = new Hono().get('/billing', (c) => { throw new Error('Not implemented') })
