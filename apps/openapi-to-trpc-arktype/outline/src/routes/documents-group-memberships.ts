import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../components'

const t = initTRPC.create()

export const documentsGroupMembershipsRouter = t.router({
  postDocumentsGroupMemberships: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          id: type('string').describe(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          'query?': type('string').describe('Filter memberships by group names'),
          'permission?': PermissionSchema,
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groups?': type(GroupSchema).array(),
          'groupMemberships?': type(CollectionGroupMembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
