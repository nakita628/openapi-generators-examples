import { Hono } from 'hono'

export const balanceHandler = new Hono().get('/balance', (c) => { throw new Error('Not implemented') })
