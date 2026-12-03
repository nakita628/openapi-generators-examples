import { Hono } from 'hono'

export const testHandler = new Hono().get('/test', (c) => { throw new Error('Not implemented') })
