import { Hono } from 'hono'

export const checksumJsonHandler = new Hono().get('/checksum.json', (c) => { throw new Error('Not implemented') })
