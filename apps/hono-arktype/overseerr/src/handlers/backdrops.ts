import { Hono } from 'hono'

export const backdropsHandler = new Hono().get('/backdrops', (c) => { throw new Error('Not implemented') })
