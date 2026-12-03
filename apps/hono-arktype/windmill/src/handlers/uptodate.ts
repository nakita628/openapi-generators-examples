import { Hono } from 'hono'

export const uptodateHandler = new Hono().get('/uptodate', (c) => { throw new Error('Not implemented') })
