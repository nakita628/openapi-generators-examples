import { Hono } from 'hono'

export const livezHandler = new Hono().get('/livez', (c) => { throw new Error('Not implemented') })
