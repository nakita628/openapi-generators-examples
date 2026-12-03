import { Hono } from 'hono'

export const deflateHandler = new Hono().get('/deflate', (c) => { throw new Error('Not implemented') })
