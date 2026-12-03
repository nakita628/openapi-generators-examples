import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const invitesJsonRouter = t.router({
  postInvitesJson: t.procedure
    .input(
      type({
        'custom_message?': type('string').describe('optional, for email invites'),
        'email?': type('string').describe('required for email invites only'),
        'expires_at?': type('string').describe(
          'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        ),
        'group_id?': type('number.integer').describe('optional, either this or `group_names`'),
        'group_names?': type('string').describe('optional, either this or `group_id`'),
        'max_redemptions_allowed?': type('number.integer').describe('optional, for link invites'),
        'skip_email?': 'boolean',
        'topic_id?': 'number.integer',
      }),
    )
    .output(
      type({
        'created_at?': 'string',
        'custom_message?': 'string | null',
        'email?': 'string',
        'emailed?': 'boolean',
        'expired?': 'boolean',
        'expires_at?': 'string',
        'groups?': 'unknown[]',
        'id?': 'number.integer',
        'link?': 'string',
        'topics?': 'unknown[]',
        'updated_at?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
