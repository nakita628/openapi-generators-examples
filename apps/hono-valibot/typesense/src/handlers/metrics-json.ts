import { Hono } from 'hono'

export const metricsJsonHandler = new Hono().get('/metrics.json', (c) => { throw new Error('Not implemented') })
