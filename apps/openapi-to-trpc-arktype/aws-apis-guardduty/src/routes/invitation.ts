import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const invitationRouter = t.router({
  postInvitationDecline: t.procedure
    .input(
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
          ),
      }),
    )
    .output(DeclineInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationDelete: t.procedure
    .input(
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
          ),
      }),
    )
    .output(DeleteInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationCount: t.procedure.output(GetInvitationsCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInvitation: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
