import { Hono } from 'hono'

export const topupsHandler = new Hono().get('/topups', (c) => { throw new Error('Not implemented') })
