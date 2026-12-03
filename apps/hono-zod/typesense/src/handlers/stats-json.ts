import { Hono } from 'hono'

export const statsJsonHandler = new Hono().get('/stats.json', (c) => { throw new Error('Not implemented') })
