import { Hono } from 'hono'

export const systemHandler = new Hono().get('/system', (c) => { throw new Error('Not implemented') })
