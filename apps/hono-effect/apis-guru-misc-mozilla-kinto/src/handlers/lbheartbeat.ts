import { Hono } from 'hono'

export const lbheartbeatHandler = new Hono().get('/__lbheartbeat__', (c) => { throw new Error('Not implemented') })
