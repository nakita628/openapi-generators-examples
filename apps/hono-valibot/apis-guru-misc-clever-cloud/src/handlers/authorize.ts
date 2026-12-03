import { Hono } from 'hono'

export const authorizeHandler = new Hono().post('/authorize', (c) => { throw new Error('Not implemented') })
