import { Hono } from 'hono'

export const endpointsHandler = new Hono().get('/endpoints', (c) => { throw new Error('Not implemented') })
