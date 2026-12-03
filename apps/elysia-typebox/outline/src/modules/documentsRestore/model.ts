import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsRestoreModel = {
  documentsRestoreBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    collectionId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Identifier for the collection to restore the document to.',
      }),
    ),
    revisionId: t.Optional(
      t.String({ format: 'uuid', description: 'Identifier for the revision to restore to.' }),
    ),
  }),
  documentsRestoreResponse200: t.Object({
    data: t.Optional(DocumentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsRestoreResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsRestoreModel = {
  [k in keyof typeof DocumentsRestoreModel]: UnwrapSchema<(typeof DocumentsRestoreModel)[k]>
}
