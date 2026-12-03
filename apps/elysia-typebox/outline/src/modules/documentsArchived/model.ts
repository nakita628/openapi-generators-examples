import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const DocumentsArchivedModel = {
  documentsArchivedBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      collectionId: t.Optional(
        t.String({ format: 'uuid', description: 'Optionally filter to a specific collection' }),
      ),
    }),
  ]),
  documentsArchivedResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsArchivedResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsArchivedModel = {
  [k in keyof typeof DocumentsArchivedModel]: UnwrapSchema<(typeof DocumentsArchivedModel)[k]>
}
