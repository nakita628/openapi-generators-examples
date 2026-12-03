import { Hono } from 'hono'

export const meHandler = new Hono().get('/me', (c) => { throw new Error('Not implemented') }).get('/me/plan', (c) => { throw new Error('Not implemented') })
