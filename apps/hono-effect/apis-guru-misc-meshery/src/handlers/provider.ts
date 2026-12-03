import { Hono } from 'hono'

export const providerHandler = new Hono().get('/provider', (c) => { throw new Error('Not implemented') })
