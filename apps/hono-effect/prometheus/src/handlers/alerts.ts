import { Hono } from 'hono'

export const alertsHandler = new Hono().get('/alerts', (c) => { throw new Error('Not implemented') })
