import { Hono } from 'hono'

export const faxesHandler = new Hono().get('/faxes', (c) => { throw new Error('Not implemented') })
