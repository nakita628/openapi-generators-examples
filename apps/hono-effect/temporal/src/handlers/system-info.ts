import { Hono } from 'hono'

export const systemInfoHandler = new Hono().get('/system-info', (c) => { throw new Error('Not implemented') })
