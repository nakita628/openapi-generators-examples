import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminAppsRestrictedListHandler = new Hono().get(
  '/admin.apps.restricted.list',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      team_id: v.optional(v.string()),
      enterprise_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
