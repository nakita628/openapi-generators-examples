import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationSchema,
  PolicySchema,
  ShareSchema,
  SortingSchema,
} from '../../components/schemas'

export const SharesListModel = {
  sharesListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      query: t.Optional(
        t.String({ description: 'Filter to shared documents matching a search query' }),
      ),
    }),
  ]),
  sharesListResponse200: t.Object({
    data: t.Optional(t.Array(ShareSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  sharesListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SharesListModel = {
  [k in keyof typeof SharesListModel]: UnwrapSchema<(typeof SharesListModel)[k]>
}
