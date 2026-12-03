import { Hono } from 'hono'

export const denyHandler = new Hono().get('/deny', (c) => { throw new Error('Not implemented') })
