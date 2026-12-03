import { Hono } from 'hono'

export const apiHandler = new Hono().get('/api/plugins', (c) => { throw new Error('Not implemented') })
