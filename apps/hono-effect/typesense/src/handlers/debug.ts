import { Hono } from 'hono'

export const debugHandler = new Hono().get('/debug', (c) => { throw new Error('Not implemented') })
