import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  sValidator(
    'json',
    v.strictObject({
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('required for email invites only'),
          v.metadata({ examples: ['not-a-user-yet@example.com'] }),
        ),
      ),
      skip_email: v.optional(v.boolean(), false),
      custom_message: v.optional(v.pipe(v.string(), v.description('optional, for email invites'))),
      max_redemptions_allowed: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description('optional, for link invites'),
        v.metadata({ examples: [5] }),
      ),
      topic_id: v.optional(v.pipe(v.number(), v.integer())),
      group_ids: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
          ),
          v.metadata({ examples: ['42,43'] }),
        ),
      ),
      group_names: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
          ),
          v.metadata({ examples: ['foo,bar'] }),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.description('optional, if not supplied, the invite_expiry_days site\nsetting is used'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
