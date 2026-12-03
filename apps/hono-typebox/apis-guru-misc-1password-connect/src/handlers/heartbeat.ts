import { Hono } from 'hono'

export const heartbeatHandler = new Hono().get('/heartbeat', (c) => { throw new Error('Not implemented') })
