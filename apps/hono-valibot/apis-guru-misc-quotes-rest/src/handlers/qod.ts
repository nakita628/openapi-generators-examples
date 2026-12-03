import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const qodHandler = new Hono()
  .get(
    '/qod',
    sValidator(
      'query',
      v.object({ category: v.optional(v.string()), language: v.optional(v.string(), 'en') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qod/categories',
    sValidator(
      'query',
      v.object({
        language: v.optional(v.string(), 'en'),
        detailed: v.optional(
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
  .get('/qod/languages', (c) => { throw new Error('Not implemented') })
