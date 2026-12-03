import { Hono } from 'hono'

export const analyticsHandler = new Hono().get('/analytics/preview', (c) => { throw new Error('Not implemented') })
