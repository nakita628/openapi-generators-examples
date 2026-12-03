import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsDuplicateModel = {
  documentsDuplicateBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    title: t.Optional(
      t.String({ maxLength: 100, description: 'New title for the duplicated document' }),
    ),
    recursive: t.Optional(
      t.Boolean({ description: 'Whether child documents should also be duplicated' }),
    ),
    publish: t.Optional(t.Boolean({ description: 'Whether the new document should be published' })),
    collectionId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Identifier for the collection the document should be copied to',
      }),
    ),
    parentDocumentId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Identifier for the parent document the document should be copied to',
      }),
    ),
  }),
  documentsDuplicateResponse200: t.Object({
    data: t.Optional(t.Object({ documents: t.Optional(t.Array(DocumentSchema)) })),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsDuplicateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsDuplicateModel = {
  [k in keyof typeof DocumentsDuplicateModel]: UnwrapSchema<(typeof DocumentsDuplicateModel)[k]>
}
