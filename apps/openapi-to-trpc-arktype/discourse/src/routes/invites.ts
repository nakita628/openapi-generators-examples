import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvitesCreateMultipleJson: t.procedure
    .input(
      type({
        'email?': type('string').describe(
          'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
        ),
        'skip_email?': 'boolean',
        'custom_message?': type('string').describe('optional, for email invites'),
        'max_redemptions_allowed?': type('number.integer').describe('optional, for link invites'),
        'topic_id?': 'number.integer',
        'group_ids?': type('string').describe(
          'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
        ),
        'group_names?': type('string').describe(
          'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
        ),
        'expires_at?': type('string').describe(
          'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        ),
      }),
    )
    .output(
      type({
        'num_successfully_created_invitations?': 'number.integer',
        'num_failed_invitations?': 'number.integer',
        'failed_invitations?': 'unknown[]',
        'successful_invitations?': 'unknown[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
