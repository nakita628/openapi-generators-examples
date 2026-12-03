import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const basicHandler = new Hono().get(
  '/basic/:format',
  sValidator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  sValidator(
    'query',
    v.object({
      number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
      country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
