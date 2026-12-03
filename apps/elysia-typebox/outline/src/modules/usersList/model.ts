import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserFilterSchema,
  UserRoleSchema,
} from '../../components/schemas'

export const UsersListModel = {
  usersListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      query: t.Optional(t.String({ example: 'jane' })),
      filters: t.Optional(
        t.Array(UserFilterSchema, {
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
        }),
      ),
      emails: t.Optional(
        t.Array(t.String(), {
          example: ['jane.crandall@mail.com', 'prudence.crandall@mail.com'],
          description:
            'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
          deprecated: true,
        }),
      ),
      filter: t.Optional(
        t.UnionEnum(['all', 'invited', 'active', 'suspended'], {
          description:
            'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
          deprecated: true,
          default: undefined,
        }),
      ),
      role: t.Optional(UserRoleSchema),
    }),
  ]),
  usersListResponse200: t.Object({
    data: t.Optional(t.Array(UserSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  usersListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersListModel = {
  [k in keyof typeof UsersListModel]: UnwrapSchema<(typeof UsersListModel)[k]>
}
