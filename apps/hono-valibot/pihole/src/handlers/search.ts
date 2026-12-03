import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono().get(
  '/search/:domain',
  sValidator(
    'param',
    v.object({
      domain: v.pipe(v.optional(v.string(), ''), v.metadata({ examples: ['doubleclick.net'] })),
    }),
  ),
  sValidator(
    'query',
    v.object({
      partial: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.metadata({ examples: [false] }),
      ),
      N: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '20',
        ),
        v.metadata({ examples: [20], default: 20 }),
      ),
      debug: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
