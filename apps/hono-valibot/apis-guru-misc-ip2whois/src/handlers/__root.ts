import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    v.object({ domain: v.string(), key: v.string(), format: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
