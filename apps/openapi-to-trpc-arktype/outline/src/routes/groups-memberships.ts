import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupMembershipSchema, PaginationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsMembershipsRouter = t.router({
  postGroupsMemberships: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          id: type('string').describe('Group id'),
          'query?': type('string').describe('Filter memberships by user names'),
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'groupMemberships?': type(GroupMembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
