import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InviteSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvites: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        actionable_by: type({
          'login?': type('string').describe('The login of the invited user'),
          id: 'unknown',
        }).describe('The user to invite'),
        enterprise: type({ id: type('string').describe('The ID of the enterprise') }).describe(
          'The enterprise to invite the user to',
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
