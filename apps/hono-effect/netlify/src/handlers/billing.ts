import { Hono } from 'hono'

export const billingHandler = new Hono().get('/billing/payment_methods', (c) => { throw new Error('Not implemented') })
