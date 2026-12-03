import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsDecline: t.procedure
    .input(
      type({
        AccountIds: type(NonEmptyStringSchema)
          .array()
          .describe(
            'The list of prospective member account IDs for which to decline an invitation.',
          ),
      }),
    )
    .output(DeclineInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDelete: t.procedure
    .input(
      type({
        AccountIds: type(NonEmptyStringSchema)
          .array()
          .describe(
            'The list of member account IDs that received the invitations you want to delete.',
          ),
      }),
    )
    .output(DeleteInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsCount: t.procedure.output(GetInvitationsCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInvitations: t.procedure
    .input(
      type({ 'MaxResults?': 'number.integer >= 1 & number.integer <= 50', 'NextToken?': 'string' }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
