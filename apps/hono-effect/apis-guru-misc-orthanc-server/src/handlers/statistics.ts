import { Hono } from 'hono'

export const statisticsHandler = new Hono().get('/statistics', (c) => { throw new Error('Not implemented') })
