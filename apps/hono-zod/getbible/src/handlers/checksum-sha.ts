import { Hono } from 'hono'

export const checksumShaHandler = new Hono().get('/checksum.sha', (c) => { throw new Error('Not implemented') })
