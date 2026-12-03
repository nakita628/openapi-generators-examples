import { Hono } from 'hono'

export const readyzHandler = new Hono().get('/readyz', (c) => { throw new Error('Not implemented') })
