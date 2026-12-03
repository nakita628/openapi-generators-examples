import { Hono } from 'hono'

export const brotliHandler = new Hono().get('/brotli', (c) => { throw new Error('Not implemented') })
