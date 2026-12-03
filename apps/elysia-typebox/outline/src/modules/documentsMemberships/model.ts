import { t, type UnwrapSchema } from 'elysia'
import {
  MembershipSchema,
  PaginationSchema,
  PermissionSchema,
  UserSchema,
} from '../../components/schemas'

export const DocumentsMembershipsModel = {
  documentsMembershipsBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    query: t.Optional(t.String({ description: 'If set, will filter the results by user name' })),
    permission: t.Optional(PermissionSchema),
  }),
  documentsMembershipsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        users: t.Optional(t.Array(UserSchema)),
        memberships: t.Optional(t.Array(MembershipSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsMembershipsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsMembershipsModel = {
  [k in keyof typeof DocumentsMembershipsModel]: UnwrapSchema<(typeof DocumentsMembershipsModel)[k]>
}
