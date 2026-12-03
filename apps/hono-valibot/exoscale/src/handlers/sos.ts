import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  sValidator('param', v.object({ bucket: v.string() })),
  sValidator('query', v.partial(v.object({ key: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
