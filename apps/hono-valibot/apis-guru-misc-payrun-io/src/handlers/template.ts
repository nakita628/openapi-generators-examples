import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  sValidator('param', v.object({ DtoDataType: v.string() })),
  sValidator(
    'header',
    v.object({
      authorization: v.optional(v.string(), 'Auto'),
      'api-version': v.optional(v.string(), 'default'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
