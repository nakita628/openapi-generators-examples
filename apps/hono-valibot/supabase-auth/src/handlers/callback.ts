import { Hono } from 'hono'

export const callbackHandler = new Hono().get('/callback', (c) => { throw new Error('Not implemented') }).post('/callback', (c) => { throw new Error('Not implemented') })
