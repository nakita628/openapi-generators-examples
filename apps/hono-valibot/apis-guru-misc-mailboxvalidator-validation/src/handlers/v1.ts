import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  sValidator(
    'query',
    v.object({
      format: v.optional(v.picklist(['json', 'xml'])),
      email: v.string(),
      key: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
