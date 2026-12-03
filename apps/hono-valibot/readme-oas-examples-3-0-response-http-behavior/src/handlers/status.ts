import { Hono } from 'hono'

export const statusHandler = new Hono().get('/status/302', (c) => { throw new Error('Not implemented') }).get('/status/204', (c) => { throw new Error('Not implemented') })
