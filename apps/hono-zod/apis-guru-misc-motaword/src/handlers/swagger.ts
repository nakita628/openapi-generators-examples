import { Hono } from 'hono'

export const swaggerHandler = new Hono().get('/swagger', (c) => { throw new Error('Not implemented') })
