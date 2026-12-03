import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  GroupSchema,
  GroupMembershipSchema,
  PaginationSchema,
  PolicySchema,
} from '../../components/schemas'

export const GroupmembershipsListModel = {
  groupMembershipsListBody: t.Intersect([
    PaginationSchema,
    t.Object({
      groupId: t.Optional(
        t.String({ format: 'uuid', description: 'Filter to memberships for a specific group.' }),
      ),
    }),
  ]),
  groupMembershipsListResponse200: t.Object({
    data: t.Optional(
      t.Object({
        groupMemberships: t.Optional(t.Array(GroupMembershipSchema)),
        groups: t.Optional(t.Array(GroupSchema)),
        documents: t.Optional(t.Array(DocumentSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  groupMembershipsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupmembershipsListModel = {
  [k in keyof typeof GroupmembershipsListModel]: UnwrapSchema<(typeof GroupmembershipsListModel)[k]>
}
