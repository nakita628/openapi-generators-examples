import { Hono } from 'hono'

export const distributionsHandler = new Hono().get('/distributions', (c) => { throw new Error('Not implemented') })
