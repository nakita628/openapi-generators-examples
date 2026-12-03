import { Hono } from 'hono'

export const docsHandler = new Hono().get('/docs', (c) => { throw new Error('Not implemented') })
