import { t, type UnwrapSchema } from 'elysia'
import {
  MembershipSchema,
  PaginationSchema,
  PermissionSchema,
  UserSchema,
} from '../../components/schemas'

export const CollectionsMembershipsModel = {
  collectionsMembershipsBody: t.Intersect([
    PaginationSchema,
    t.Object({
      id: t.String({ format: 'uuid', description: 'Identifier for the collection' }),
      query: t.Optional(
        t.String({ example: 'jenny', description: 'Filter memberships by user names' }),
      ),
      permission: t.Optional(PermissionSchema),
    }),
  ]),
  collectionsMembershipsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        users: t.Optional(t.Array(UserSchema)),
        memberships: t.Optional(t.Array(MembershipSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
  }),
  collectionsMembershipsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsMembershipsModel = {
  [k in keyof typeof CollectionsMembershipsModel]: UnwrapSchema<
    (typeof CollectionsMembershipsModel)[k]
  >
}
