import { Hono } from 'hono'

export const pingHandler = new Hono().get('/ping', (c) => { throw new Error('Not implemented') }).on('HEAD', '/ping', (c) => { throw new Error('Not implemented') })
