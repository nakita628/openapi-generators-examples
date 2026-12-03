import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PaginationSchema, PolicySchema } from '../../components/schemas'

export const DocumentsViewedModel = {
  documentsViewedBody: t.Intersect([
    PaginationSchema,
    t.Object({
      sort: t.Optional(
        t.UnionEnum(['updatedAt', 'createdAt'], {
          description:
            'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          default: 'updatedAt',
        }),
      ),
      direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'DESC', default: 'DESC' })),
    }),
  ]),
  documentsViewedResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsViewedResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsViewedModel = {
  [k in keyof typeof DocumentsViewedModel]: UnwrapSchema<(typeof DocumentsViewedModel)[k]>
}
