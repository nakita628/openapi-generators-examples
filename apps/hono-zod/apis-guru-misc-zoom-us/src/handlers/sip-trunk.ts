import { Hono } from 'hono'

export const sipTrunkHandler = new Hono().get('/sip_trunk/numbers', (c) => { throw new Error('Not implemented') })
