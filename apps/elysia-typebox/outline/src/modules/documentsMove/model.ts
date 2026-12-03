import { t, type UnwrapSchema } from 'elysia'
import { CollectionSchema, DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsMoveModel = {
  documentsMoveBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    collectionId: t.Optional(t.String({ format: 'uuid' })),
    parentDocumentId: t.Optional(t.String({ format: 'uuid' })),
    index: t.Optional(t.Number({ description: 'The position index in the collection structure' })),
  }),
  documentsMoveResponse200: t.Object({
    data: t.Optional(
      t.Object({
        documents: t.Optional(t.Array(DocumentSchema)),
        collections: t.Optional(t.Array(CollectionSchema)),
      }),
    ),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsMoveResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsMoveModel = {
  [k in keyof typeof DocumentsMoveModel]: UnwrapSchema<(typeof DocumentsMoveModel)[k]>
}
