import { Hono } from 'hono'

export const websocketHandler = new Hono().get('/websocket', (c) => { throw new Error('Not implemented') })
