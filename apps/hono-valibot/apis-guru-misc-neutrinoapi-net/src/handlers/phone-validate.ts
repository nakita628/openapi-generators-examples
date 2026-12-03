import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const phoneValidateHandler = new Hono().get(
  '/phone-validate',
  sValidator(
    'query',
    v.object({
      number: v.string(),
      'country-code': v.optional(v.string()),
      ip: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
