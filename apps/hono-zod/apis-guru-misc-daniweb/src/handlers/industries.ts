import { Hono } from 'hono'

export const industriesHandler = new Hono().get('/industries', (c) => { throw new Error('Not implemented') })
