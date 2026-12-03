import { Hono } from 'hono'

export const vmmPingHandler = new Hono().get('/vmm.ping', (c) => { throw new Error('Not implemented') })
