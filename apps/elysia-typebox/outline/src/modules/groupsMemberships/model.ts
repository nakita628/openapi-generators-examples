import { t, type UnwrapSchema } from 'elysia'
import { GroupMembershipSchema, PaginationSchema, UserSchema } from '../../components/schemas'

export const GroupsMembershipsModel = {
  groupsMembershipsBody: t.Intersect([
    PaginationSchema,
    t.Object({
      id: t.String({ example: 'a32c2ee6-fbde-4654-841b-0eabdc71b812', description: 'Group id' }),
      query: t.Optional(
        t.String({ example: 'jenny', description: 'Filter memberships by user names' }),
      ),
    }),
  ]),
  groupsMembershipsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        users: t.Optional(t.Array(UserSchema)),
        groupMemberships: t.Optional(t.Array(GroupMembershipSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
  }),
  groupsMembershipsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsMembershipsModel = {
  [k in keyof typeof GroupsMembershipsModel]: UnwrapSchema<(typeof GroupsMembershipsModel)[k]>
}
