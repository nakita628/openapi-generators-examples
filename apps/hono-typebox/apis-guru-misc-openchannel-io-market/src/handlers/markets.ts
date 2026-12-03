import { Hono } from 'hono'

export const marketsHandler = new Hono().get('/markets/this', (c) => { throw new Error('Not implemented') })
