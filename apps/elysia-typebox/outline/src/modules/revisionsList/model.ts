import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, RevisionSchema, SortingSchema } from '../../components/schemas'

export const RevisionsListModel = {
  revisionsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      documentId: t.Optional(
        t.String({ format: 'uuid', description: 'The document ID to retrieve revisions for' }),
      ),
    }),
  ]),
  revisionsListResponse200: t.Object({
    data: t.Optional(t.Array(RevisionSchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  revisionsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type RevisionsListModel = {
  [k in keyof typeof RevisionsListModel]: UnwrapSchema<(typeof RevisionsListModel)[k]>
}
