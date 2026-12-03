import { Hono } from 'hono'

export const heroStatsHandler = new Hono().get('/heroStats', (c) => { throw new Error('Not implemented') })
