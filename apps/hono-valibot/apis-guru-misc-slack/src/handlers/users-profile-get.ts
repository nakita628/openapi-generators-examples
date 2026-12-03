import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersProfileGetHandler = new Hono().get(
  '/users.profile.get',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      include_labels: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      user: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
