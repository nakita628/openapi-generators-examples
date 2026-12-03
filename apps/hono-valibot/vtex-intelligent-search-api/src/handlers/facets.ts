import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  sValidator('param', v.object({ facets: v.optional(v.nullable(v.string()), '/') })),
  sValidator(
    'query',
    v.object({
      query: v.optional(v.string()),
      locale: v.optional(v.nullable(v.string())),
      hideUnavailableItems: v.optional(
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
