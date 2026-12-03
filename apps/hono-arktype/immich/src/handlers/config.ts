import { Hono } from 'hono'

export const configHandler = new Hono().get('/config', (c) => { throw new Error('Not implemented') }).get('/config/defaults', (c) => { throw new Error('Not implemented') })
