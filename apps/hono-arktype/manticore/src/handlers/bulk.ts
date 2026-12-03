import { Hono } from 'hono'

export const bulkHandler = new Hono().post('/bulk', (c) => { throw new Error('Not implemented') })
