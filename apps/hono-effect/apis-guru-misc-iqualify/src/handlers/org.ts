import { Hono } from 'hono'

export const orgHandler = new Hono().get('/org', (c) => { throw new Error('Not implemented') })
