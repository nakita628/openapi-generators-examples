import { Hono } from 'hono'

export const bulkHandler = new Hono().post('/bulk/md5', (c) => { throw new Error('Not implemented') }).post('/bulk/sha1', (c) => { throw new Error('Not implemented') })
