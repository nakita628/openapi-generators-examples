import { t, type UnwrapSchema } from 'elysia'
import {
  GroupSchema,
  GroupMembershipSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const GroupsListModel = {
  groupsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      userId: t.Optional(
        t.String({ format: 'uuid', description: 'Filter to groups including a specific user' }),
      ),
      externalId: t.Optional(
        t.String({ format: 'uuid', description: 'Filter to groups matching an external ID' }),
      ),
      query: t.Optional(
        t.String({ format: 'uuid', description: 'Filter to groups matching a search query' }),
      ),
    }),
  ]),
  groupsListResponse200: t.Object({
    data: t.Optional(
      t.Object({
        groups: t.Optional(t.Array(GroupSchema)),
        groupMemberships: t.Optional(
          t.Array(GroupMembershipSchema, {
            description:
              'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
          }),
        ),
      }),
    ),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  groupsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsListModel = {
  [k in keyof typeof GroupsListModel]: UnwrapSchema<(typeof GroupsListModel)[k]>
}
