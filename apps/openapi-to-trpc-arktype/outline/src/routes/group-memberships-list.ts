import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentSchema,
  GroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const groupMembershipsListRouter = t.router({
  postGroupMembershipsList: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          'groupId?': type('string.uuid').describe('Filter to memberships for a specific group.'),
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groupMemberships?': type(GroupMembershipSchema).array(),
          'groups?': type(GroupSchema).array(),
          'documents?': type(DocumentSchema).array(),
        }),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
