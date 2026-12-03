import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const lookupHandler = new Hono()
  .get('/lookup/md5/:md5', sValidator('param', z.object({ md5: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/lookup/sha1/:sha1', sValidator('param', z.object({ sha1: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/lookup/sha256/:sha256', sValidator('param', z.object({ sha256: z.string() })), (c) => { throw new Error('Not implemented') })
