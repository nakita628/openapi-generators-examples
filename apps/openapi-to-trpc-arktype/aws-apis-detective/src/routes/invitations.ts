import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListInvitationsResponseSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsList: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
