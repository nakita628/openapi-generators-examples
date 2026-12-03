import { Hono } from 'hono'

export const chargesHandler = new Hono().get('/charges', (c) => { throw new Error('Not implemented') }).post('/charges', (c) => { throw new Error('Not implemented') })
