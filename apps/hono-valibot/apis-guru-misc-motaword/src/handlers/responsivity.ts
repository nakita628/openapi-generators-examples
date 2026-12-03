import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  sValidator(
    'query',
    v.object({ period: v.optional(v.picklist(['monthly', 'weekly']), 'monthly') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
