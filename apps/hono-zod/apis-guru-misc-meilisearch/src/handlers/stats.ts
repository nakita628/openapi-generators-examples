import { Hono } from 'hono'

export const statsHandler = new Hono().get('/stats', (c) => { throw new Error('Not implemented') })
