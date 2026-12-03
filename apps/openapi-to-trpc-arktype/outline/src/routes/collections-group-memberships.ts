import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsGroupMembershipsRouter = t.router({
  postCollectionsGroupMemberships: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          id: type('string.uuid').describe('Identifier for the collection'),
          'query?': type('string').describe('Filter memberships by group names'),
          'permission?': PermissionSchema,
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groups?': type(GroupSchema).array(),
          'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
