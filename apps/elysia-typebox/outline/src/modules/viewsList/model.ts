import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, ViewSchema } from '../../components/schemas'

export const ViewsListModel = {
  viewsListBody: t.Intersect([
    PaginationSchema,
    t.Object({
      documentId: t.String({
        format: 'uuid',
        description: 'The document ID to retrieve views for',
      }),
      includeSuspended: t.Optional(
        t.Boolean({ description: 'Whether to include views from suspended users', default: false }),
      ),
    }),
  ]),
  viewsListResponse200: t.Object({
    data: t.Optional(t.Array(ViewSchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  viewsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type ViewsListModel = {
  [k in keyof typeof ViewsListModel]: UnwrapSchema<(typeof ViewsListModel)[k]>
}
