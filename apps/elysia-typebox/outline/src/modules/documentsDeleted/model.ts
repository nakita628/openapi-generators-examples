import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  DocumentsDeletedFilterSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const DocumentsDeletedModel = {
  documentsDeletedBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      filters: t.Optional(
        t.Array(DocumentsDeletedFilterSchema, {
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
        }),
      ),
    }),
  ]),
  documentsDeletedResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsDeletedResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsDeletedModel = {
  [k in keyof typeof DocumentsDeletedModel]: UnwrapSchema<(typeof DocumentsDeletedModel)[k]>
}
