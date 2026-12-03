import { Hono } from 'hono'

export const authHandler = new Hono().get('/auth', (c) => { throw new Error('Not implemented') })
