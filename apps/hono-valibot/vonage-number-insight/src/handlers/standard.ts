import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const standardHandler = new Hono().get(
  '/standard/:format',
  sValidator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  sValidator(
    'query',
    v.object({
      number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
      country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
      cnam: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
