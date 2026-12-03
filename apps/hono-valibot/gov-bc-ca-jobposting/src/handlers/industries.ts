import { Hono } from 'hono'

export const industriesHandler = new Hono().get('/Industries', (c) => { throw new Error('Not implemented') })
