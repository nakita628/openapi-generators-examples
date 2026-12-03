import { Hono } from 'hono'

export const pluginsHandler = new Hono().get('/plugins', (c) => { throw new Error('Not implemented') })
