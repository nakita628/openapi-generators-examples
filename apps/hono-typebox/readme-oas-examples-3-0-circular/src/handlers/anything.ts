import { Hono } from 'hono'

export const anythingHandler = new Hono().get('/anything', (c) => { throw new Error('Not implemented') })
