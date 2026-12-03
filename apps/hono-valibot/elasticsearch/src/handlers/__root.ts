import { Hono } from 'hono'

export const rootHandler = new Hono().get('/', (c) => { throw new Error('Not implemented') }).on('HEAD', '/', (c) => { throw new Error('Not implemented') })
