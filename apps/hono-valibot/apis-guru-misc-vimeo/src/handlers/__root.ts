import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    v.partial(
      v.object({
        openapi: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: ['true'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
