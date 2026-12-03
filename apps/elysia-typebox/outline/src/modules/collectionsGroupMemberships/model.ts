import { t, type UnwrapSchema } from 'elysia'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../../components/schemas'

export const CollectionsGroupMembershipsModel = {
  collectionsGroupMembershipsBody: t.Intersect([
    PaginationSchema,
    t.Object({
      id: t.String({ format: 'uuid', description: 'Identifier for the collection' }),
      query: t.Optional(
        t.String({ example: 'developers', description: 'Filter memberships by group names' }),
      ),
      permission: t.Optional(PermissionSchema),
    }),
  ]),
  collectionsGroupMembershipsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        groups: t.Optional(t.Array(GroupSchema)),
        collectionGroupMemberships: t.Optional(t.Array(CollectionGroupMembershipSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
  }),
  collectionsGroupMembershipsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsGroupMembershipsModel = {
  [k in keyof typeof CollectionsGroupMembershipsModel]: UnwrapSchema<
    (typeof CollectionsGroupMembershipsModel)[k]
  >
}
