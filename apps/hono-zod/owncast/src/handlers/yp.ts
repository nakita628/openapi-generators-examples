import { Hono } from 'hono'

export const ypHandler = new Hono().get('/yp', (c) => { throw new Error('Not implemented') })
