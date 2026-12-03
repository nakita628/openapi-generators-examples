import { Hono } from 'hono'

export const statusHandler = new Hono().post('/status/401', (c) => { throw new Error('Not implemented') })
