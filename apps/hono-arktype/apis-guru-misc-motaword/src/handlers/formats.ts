import { Hono } from 'hono'

export const formatsHandler = new Hono().get('/formats', (c) => { throw new Error('Not implemented') })
