import { Hono } from 'hono'

export const liveBalanceHandler = new Hono().get('/live-balance', (c) => { throw new Error('Not implemented') })
