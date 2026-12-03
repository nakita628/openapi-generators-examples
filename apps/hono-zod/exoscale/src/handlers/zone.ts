import { Hono } from 'hono'

export const zoneHandler = new Hono().get('/zone', (c) => { throw new Error('Not implemented') })
