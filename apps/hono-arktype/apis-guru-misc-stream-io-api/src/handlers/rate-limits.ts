import { Hono } from 'hono'

export const rateLimitsHandler = new Hono().get('/rate_limits', (c) => { throw new Error('Not implemented') })
