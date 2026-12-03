import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  MembershipSchema,
  PaginationSchema,
  PolicySchema,
} from '../../components/schemas'

export const UsermembershipsListModel = {
  userMembershipsListResponse200: t.Object({
    data: t.Optional(
      t.Object({
        memberships: t.Optional(t.Array(MembershipSchema)),
        documents: t.Optional(t.Array(DocumentSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  userMembershipsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsermembershipsListModel = {
  [k in keyof typeof UsermembershipsListModel]: UnwrapSchema<(typeof UsermembershipsListModel)[k]>
}
