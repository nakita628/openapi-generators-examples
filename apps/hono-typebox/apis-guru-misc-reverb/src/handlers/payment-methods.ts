import { Hono } from 'hono'

export const paymentMethodsHandler = new Hono().get('/payment_methods', (c) => { throw new Error('Not implemented') })
