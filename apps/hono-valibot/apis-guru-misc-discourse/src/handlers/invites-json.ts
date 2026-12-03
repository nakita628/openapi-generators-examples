import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  sValidator(
    'json',
    v.object({
      custom_message: v.optional(v.pipe(v.string(), v.description('optional, for email invites'))),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('required for email invites only'),
          v.metadata({ examples: ['not-a-user-yet@example.com'] }),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.description('optional, if not supplied, the invite_expiry_days site\nsetting is used'),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('optional, either this or `group_names`'),
        ),
      ),
      group_names: v.optional(
        v.pipe(v.string(), v.description('optional, either this or `group_id`')),
      ),
      max_redemptions_allowed: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description('optional, for link invites'),
        v.metadata({ examples: [5] }),
      ),
      skip_email: v.optional(v.boolean(), false),
      topic_id: v.optional(v.pipe(v.number(), v.integer())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
