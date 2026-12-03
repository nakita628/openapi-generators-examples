import { Hono } from 'hono'

export const sipHandler = new Hono().get('/sip', (c) => { throw new Error('Not implemented') })
