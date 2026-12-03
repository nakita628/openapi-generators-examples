import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InviteSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvites: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        enterprise: type({ id: type('string').describe('The ID of the enterprise.') }).describe(
          'The enterprise to invite the user to.',
        ),
        actionable_by: type({
          'login?': type('string').describe('The login of the invited user.'),
          id: 'unknown',
        }).describe('The user to invite.'),
        'is_auto_roll_in_enabled?': type('boolean').describe(
          "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
        ),
      }),
    )
    .output(InviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitesInviteId: t.procedure
    .input(type({ invite_id: 'string', 'fields?': 'string[]' }))
    .output(InviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
