import { Hono } from 'hono'

export const versionHandler = new Hono().get('/version', (c) => { throw new Error('Not implemented') }).options('/version', (c) => { throw new Error('Not implemented') })
