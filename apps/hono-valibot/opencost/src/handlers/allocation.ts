import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const allocationHandler = new Hono().get(
  '/allocation',
  sValidator(
    'query',
    v.object({
      window: v.string(),
      aggregate: v.optional(v.string()),
      step: v.optional(v.string()),
      accumulate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
