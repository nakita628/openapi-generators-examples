import { Hono } from 'hono'

export const livenessHandler = new Hono().get('/liveness', (c) => { throw new Error('Not implemented') })
