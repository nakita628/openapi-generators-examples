import { Hono } from 'hono'

export const cloudsHandler = new Hono().get('/clouds', (c) => { throw new Error('Not implemented') })
