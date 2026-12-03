import { Hono } from 'hono'

export const gzipHandler = new Hono().get('/gzip', (c) => { throw new Error('Not implemented') })
