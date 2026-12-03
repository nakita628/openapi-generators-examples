import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const collectionsMembershipsRouter = t.router({
  postCollectionsMemberships: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          id: type('string.uuid').describe('Identifier for the collection'),
          'query?': type('string').describe('Filter memberships by user names'),
          'permission?': PermissionSchema,
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'memberships?': type(MembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
