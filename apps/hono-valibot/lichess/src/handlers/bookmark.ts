import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bookmarkHandler = new Hono().post(
  '/bookmark/:gameId',
  sValidator(
    'param',
    v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        v: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
