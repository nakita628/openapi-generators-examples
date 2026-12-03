import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const invitesJsonRouter = t.router({
  postInvitesJson: t.procedure
    .input(
      type({
        'email?': type('string').describe('required for email invites only'),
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
        '+': 'reject',
      }),
    )
    .output(
      type({
        id: 'number.integer',
        invite_key: 'string',
        link: 'string',
        description: 'string | null',
        email: 'string',
        domain: 'string | null',
        emailed: 'boolean',
        can_delete_invite: 'boolean',
        custom_message: 'string | null',
        created_at: 'string',
        updated_at: 'string',
        expires_at: 'string',
        expired: 'boolean',
        grants_admin: 'boolean',
        grants_moderator: 'boolean',
        topics: type(type({})).array(),
        groups: type(type({})).array(),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
