import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reactionsGetHandler = new Hono().get(
  '/reactions.get',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      channel: v.optional(v.string()),
      file: v.optional(v.string()),
      file_comment: v.optional(v.string()),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timestamp: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
