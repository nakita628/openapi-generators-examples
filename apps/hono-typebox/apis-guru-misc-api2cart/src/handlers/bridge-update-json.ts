import { Hono } from 'hono'

export const bridgeUpdateJsonHandler = new Hono().post('/bridge.update.json', (c) => { throw new Error('Not implemented') })
