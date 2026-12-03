import { Hono } from 'hono'

export const searchHandler = new Hono().get('/search', (c) => { throw new Error('Not implemented') })
