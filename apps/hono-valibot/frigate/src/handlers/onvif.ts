import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const onvifHandler = new Hono().get(
  '/onvif/probe',
  sValidator(
    'query',
    v.object({
      host: v.optional(v.string()),
      port: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '80',
        ),
        v.metadata({ default: 80 }),
      ),
      username: v.optional(v.string(), ''),
      password: v.optional(v.string(), ''),
      test: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      auth_type: v.optional(v.string(), 'basic'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
