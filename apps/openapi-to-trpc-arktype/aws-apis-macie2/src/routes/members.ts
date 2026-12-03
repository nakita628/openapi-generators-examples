import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateMemberResponseSchema,
  DeleteMemberResponseSchema,
  DisassociateMemberResponseSchema,
  GetMemberResponseSchema,
  ListMembersResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembers: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'nextToken?': 'string',
        'onlyAssociated?': 'string',
      }),
    )
    .output(ListMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembers: t.procedure
    .input(
      type({
        account: type({
          'accountId?': type(StringSchema).and(
            type('unknown').describe('The Amazon Web Services account ID for the account.'),
          ),
          'email?': type(StringSchema).and(
            type('unknown').describe('The email address for the account.'),
          ),
        }).describe(
          'Specifies the details of an account to associate with an Amazon Macie administrator account.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        ),
      }),
    )
    .output(CreateMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersDisassociateId: t.procedure
    .input(type({ id: 'string' }))
    .output(DisassociateMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
