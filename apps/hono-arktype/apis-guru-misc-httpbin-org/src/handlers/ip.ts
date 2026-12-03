import { Hono } from 'hono'

export const ipHandler = new Hono().get('/ip', (c) => { throw new Error('Not implemented') })
