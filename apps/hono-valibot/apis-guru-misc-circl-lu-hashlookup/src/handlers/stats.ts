import { Hono } from 'hono'

export const statsHandler = new Hono().get('/stats/top', (c) => { throw new Error('Not implemented') })
