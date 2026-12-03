import { Hono } from 'hono'

export const sessionHandler = new Hono().get('/session', (c) => { throw new Error('Not implemented') })
