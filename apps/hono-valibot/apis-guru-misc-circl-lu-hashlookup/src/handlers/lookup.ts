import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const lookupHandler = new Hono()
  .get('/lookup/md5/:md5', sValidator('param', v.object({ md5: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/lookup/sha1/:sha1', sValidator('param', v.object({ sha1: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/lookup/sha256/:sha256', sValidator('param', v.object({ sha256: v.string() })), (c) => { throw new Error('Not implemented') })
