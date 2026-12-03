import { t, type UnwrapSchema } from 'elysia'
import {
  CollectionSchema,
  CollectionFilterSchema,
  CollectionStatusSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const CollectionsListModel = {
  collectionsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      filters: t.Optional(
        t.Array(CollectionFilterSchema, {
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
        }),
      ),
      query: t.Optional(
        t.String({
          description:
            'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      statusFilter: t.Optional(
        t.Array(CollectionStatusSchema, {
          description:
            'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
    }),
  ]),
  collectionsListResponse200: t.Object({
    data: t.Optional(t.Array(CollectionSchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  collectionsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsListModel = {
  [k in keyof typeof CollectionsListModel]: UnwrapSchema<(typeof CollectionsListModel)[k]>
}
