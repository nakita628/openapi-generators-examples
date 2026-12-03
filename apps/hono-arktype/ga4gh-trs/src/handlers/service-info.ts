import { Hono } from 'hono'

export const serviceInfoHandler = new Hono().get('/service-info', (c) => { throw new Error('Not implemented') })
