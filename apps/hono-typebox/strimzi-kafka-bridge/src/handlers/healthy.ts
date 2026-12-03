import { Hono } from 'hono'

export const healthyHandler = new Hono().get('/healthy', (c) => { throw new Error('Not implemented') })
