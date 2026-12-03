import { Hono } from 'hono'

export const utilHandler = new Hono().get('/util/ping', (c) => { throw new Error('Not implemented') })
