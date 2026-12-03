import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountDetailsSchema,
  CreateMembersResponseSchema,
  DeleteMembersResponseSchema,
  DisassociateMembersResponseSchema,
  GetMembersResponseSchema,
  InviteMembersResponseSchema,
  ListMembersResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembers: t.procedure
    .input(
      type({
        'OnlyAssociated?': 'boolean',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 50',
        'NextToken?': 'string',
      }),
    )
    .output(ListMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembers: t.procedure
    .input(
      type({
        AccountDetails: type(AccountDetailsSchema)
          .array()
          .describe(
            'The list of accounts to associate with the Security Hub administrator account. For each account, the list includes the account ID and optionally the email address.',
          ),
      }),
    )
    .output(CreateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersDelete: t.procedure
    .input(
      type({
        AccountIds: type(NonEmptyStringSchema)
          .array()
          .describe('The list of account IDs for the member accounts to delete.'),
      }),
    )
    .output(DeleteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersDisassociate: t.procedure
    .input(
      type({
        AccountIds: type(NonEmptyStringSchema)
          .array()
          .describe(
            'The account IDs of the member accounts to disassociate from the administrator account.',
          ),
      }),
    )
    .output(DisassociateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersGet: t.procedure
    .input(
      type({
        AccountIds: type(NonEmptyStringSchema)
          .array()
          .describe(
            'The list of account IDs for the Security Hub member accounts to return the details for. ',
          ),
      }),
    )
    .output(GetMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersInvite: t.procedure
    .input(
      type({
        AccountIds: type(NonEmptyStringSchema)
          .array()
          .describe(
            'The list of account IDs of the Amazon Web Services accounts to invite to Security Hub as members. ',
          ),
      }),
    )
    .output(InviteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
