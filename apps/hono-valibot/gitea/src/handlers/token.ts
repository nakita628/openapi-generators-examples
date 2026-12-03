import { Hono } from 'hono'

export const tokenHandler = new Hono().get('/token', (c) => { throw new Error('Not implemented') }).delete('/token', (c) => { throw new Error('Not implemented') })
