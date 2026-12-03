import { Hono } from 'hono'

export const networkHandler = new Hono().get('/network', (c) => { throw new Error('Not implemented') }).get('/network/eras', (c) => { throw new Error('Not implemented') })
