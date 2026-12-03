import { Hono } from 'hono'

export const serviceStatusHandler = new Hono().get('/service-status', (c) => { throw new Error('Not implemented') })
