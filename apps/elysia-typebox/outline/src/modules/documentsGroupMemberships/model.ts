import { t, type UnwrapSchema } from 'elysia'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../../components/schemas'

export const DocumentsGroupMembershipsModel = {
  documentsGroupMembershipsBody: t.Intersect([
    PaginationSchema,
    t.Object({
      id: t.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      query: t.Optional(t.String({ description: 'Filter memberships by group names' })),
      permission: t.Optional(PermissionSchema),
    }),
  ]),
  documentsGroupMembershipsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        groups: t.Optional(t.Array(GroupSchema)),
        groupMemberships: t.Optional(t.Array(CollectionGroupMembershipSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsGroupMembershipsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsGroupMembershipsModel = {
  [k in keyof typeof DocumentsGroupMembershipsModel]: UnwrapSchema<
    (typeof DocumentsGroupMembershipsModel)[k]
  >
}
