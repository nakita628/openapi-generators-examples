import { Hono } from 'hono'

export const warmupHandler = new Hono().get('/warmup', (c) => { throw new Error('Not implemented') })
