import { Hono } from 'hono'

export const uuidHandler = new Hono().get('/uuid', (c) => { throw new Error('Not implemented') })
