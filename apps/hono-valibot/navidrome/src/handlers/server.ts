import { Hono } from 'hono'

export const serverHandler = new Hono().get('/server', (c) => { throw new Error('Not implemented') })
