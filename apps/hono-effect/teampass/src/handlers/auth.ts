import { Hono } from 'hono'

export const authHandler = new Hono().post('/auth/logout', (c) => { throw new Error('Not implemented') })
