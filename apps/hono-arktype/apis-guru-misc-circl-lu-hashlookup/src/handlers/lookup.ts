import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const lookupHandler = new Hono()
  .get('/lookup/md5/:md5', sValidator('param', type({ md5: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/lookup/sha1/:sha1', sValidator('param', type({ sha1: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/lookup/sha256/:sha256', sValidator('param', type({ sha256: 'string' })), (c) => { throw new Error('Not implemented') })
