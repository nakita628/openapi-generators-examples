import { Hono } from 'hono'

export const bridgeDeleteJsonHandler = new Hono().post('/bridge.delete.json', (c) => { throw new Error('Not implemented') })
