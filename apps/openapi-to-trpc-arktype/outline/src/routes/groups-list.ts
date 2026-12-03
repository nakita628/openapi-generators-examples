import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

const t = initTRPC.create()

export const groupsListRouter = t.router({
  postGroupsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'userId?': type('string.uuid').describe('Filter to groups including a specific user'),
          'externalId?': type('string.uuid').describe('Filter to groups matching an external ID'),
          'query?': type('string.uuid').describe('Filter to groups matching a search query'),
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groups?': type(GroupSchema).array(),
          'groupMemberships?': type(GroupMembershipSchema)
            .array()
            .describe(
              'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
            ),
        }),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
