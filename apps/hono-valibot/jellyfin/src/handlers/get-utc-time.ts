import { Hono } from 'hono'

export const getUtcTimeHandler = new Hono().get('/GetUtcTime', (c) => { throw new Error('Not implemented') })
