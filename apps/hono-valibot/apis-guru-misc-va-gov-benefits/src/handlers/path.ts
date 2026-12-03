import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pathHandler = new Hono().put(
  '/path',
  sValidator('header', v.partial(v.object({ 'content-md5': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
