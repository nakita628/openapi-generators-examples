import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsMembershipsRouter = t.router({
  postDocumentsMemberships: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('If set, will filter the results by user name'),
        'permission?': PermissionSchema,
      }),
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
