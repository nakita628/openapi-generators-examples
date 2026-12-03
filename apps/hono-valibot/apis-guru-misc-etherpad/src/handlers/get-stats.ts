import { Hono } from 'hono'

export const getStatsHandler = new Hono().get('/getStats', (c) => { throw new Error('Not implemented') }).post('/getStats', (c) => { throw new Error('Not implemented') })
