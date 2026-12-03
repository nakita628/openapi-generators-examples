import { t, type UnwrapSchema } from 'elysia'
import {
  ApiKeySchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const ApikeysListModel = {
  apiKeysListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      userId: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Filter to keys belonging to this user (admin only).',
        }),
      ),
      query: t.Optional(
        t.String({ description: 'Filter to keys whose name matches this search term.' }),
      ),
    }),
  ]),
  apiKeysListResponse200: t.Object({
    data: t.Optional(t.Array(ApiKeySchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  apiKeysListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type ApikeysListModel = {
  [k in keyof typeof ApikeysListModel]: UnwrapSchema<(typeof ApikeysListModel)[k]>
}
