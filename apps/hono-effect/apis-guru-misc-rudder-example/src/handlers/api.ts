import { Hono } from 'hono'

export const apiHandler = new Hono().get('/api/changeRequests', (c) => { throw new Error('Not implemented') })
