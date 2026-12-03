import { Hono } from 'hono'

export const catalogHandler = new Hono().get('/catalog', (c) => { throw new Error('Not implemented') })
