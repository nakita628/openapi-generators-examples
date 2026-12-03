import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const migrationExchangeHandler = new Hono().get(
  '/migration.exchange',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      users: v.string(),
      team_id: v.optional(v.string()),
      to_old: v.optional(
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
