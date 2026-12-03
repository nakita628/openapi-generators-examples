import { Hono } from 'hono'

export const clientLogHandler = new Hono().post('/ClientLog/Document', (c) => { throw new Error('Not implemented') })
