import { Hono } from 'hono'

export const checksumTxtHandler = new Hono().get('/checksum.txt', (c) => { throw new Error('Not implemented') })
