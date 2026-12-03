import { Hono } from 'hono'

export const healthHandler = new Hono().get('/health', (c) => { throw new Error('Not implemented') }).get('/health/clock', (c) => { throw new Error('Not implemented') })
