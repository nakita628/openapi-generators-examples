import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mailboxProvidersHandler = new Hono().get(
  '/mailbox_providers/stats',
  sValidator(
    'query',
    v.object({
      mailbox_providers: v.optional(v.string()),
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
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      start_date: v.string(),
      end_date: v.optional(v.string()),
    }),
  ),
  sValidator(
    'header',
    v.object({
      'on-behalf-of': v.optional(
        v.string(),
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
