import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InvitationListSchema, InvitationSchema, MembershipSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(InvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(InvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvitationsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
