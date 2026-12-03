import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  sValidator('json', v.partial(v.object({ event: v.union([v.string(), v.string()]) }))),
  (c) => { throw new Error('Not implemented') },
)
