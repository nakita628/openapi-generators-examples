import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const standardHandler = new Hono().get(
  '/standard',
  sValidator(
    'query',
    v.object({ fen: v.string(), dtc: v.optional(v.picklist(['never', 'auxiliary', 'always'])) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
