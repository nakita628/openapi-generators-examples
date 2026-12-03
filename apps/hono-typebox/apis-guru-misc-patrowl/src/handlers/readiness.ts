import { Hono } from 'hono'

export const readinessHandler = new Hono().get('/readiness', (c) => { throw new Error('Not implemented') })
