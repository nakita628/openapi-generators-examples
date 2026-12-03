import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  sValidator('json', v.optional(v.string(), '{"foo":"bar"}')),
  (c) => { throw new Error('Not implemented') },
)
