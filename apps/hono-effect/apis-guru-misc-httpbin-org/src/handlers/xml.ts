import { Hono } from 'hono'

export const xmlHandler = new Hono().get('/xml', (c) => { throw new Error('Not implemented') })
