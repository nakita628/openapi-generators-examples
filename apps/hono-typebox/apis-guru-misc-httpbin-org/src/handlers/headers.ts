import { Hono } from 'hono'

export const headersHandler = new Hono().get('/headers', (c) => { throw new Error('Not implemented') })
