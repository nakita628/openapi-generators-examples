import { Hono } from 'hono'

export const versionsHandler = new Hono().get('/versions', (c) => { throw new Error('Not implemented') })
