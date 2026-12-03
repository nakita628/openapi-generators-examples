import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchperpackageHandler = new Hono().get(
  '/searchperpackage',
  sValidator(
    'query',
    v.object({
      query: v.string(),
      match_mode: v.optional(v.picklist(['literal', 'regexp']), 'regexp'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
