import { Hono } from 'hono'

export const readyHandler = new Hono().get('/ready', (c) => { throw new Error('Not implemented') })
