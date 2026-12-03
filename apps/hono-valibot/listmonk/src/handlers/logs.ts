import { Hono } from 'hono'

export const logsHandler = new Hono().get('/logs', (c) => { throw new Error('Not implemented') })
