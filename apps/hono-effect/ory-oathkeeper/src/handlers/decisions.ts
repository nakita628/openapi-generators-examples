import { Hono } from 'hono'

export const decisionsHandler = new Hono().get('/decisions', (c) => { throw new Error('Not implemented') })
