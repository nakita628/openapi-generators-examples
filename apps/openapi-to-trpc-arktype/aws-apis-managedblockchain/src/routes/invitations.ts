import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListInvitationsOutputSchema, RejectInvitationOutputSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInvitationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsInvitationId: t.procedure
    .input(
      type({
        invitationId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    )
    .output(RejectInvitationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
