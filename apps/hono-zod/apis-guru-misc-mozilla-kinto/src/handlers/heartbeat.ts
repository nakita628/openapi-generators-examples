import { Hono } from 'hono'

export const heartbeatHandler = new Hono().get('/__heartbeat__', (c) => { throw new Error('Not implemented') })
