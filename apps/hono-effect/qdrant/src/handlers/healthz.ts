import { Hono } from 'hono'

export const healthzHandler = new Hono().get('/healthz', (c) => { throw new Error('Not implemented') })
