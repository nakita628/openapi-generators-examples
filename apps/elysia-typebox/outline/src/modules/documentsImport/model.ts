import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsImportModel = {
  documentsImportBody: t.Form({
    file: t.Form(
      {},
      {
        description:
          'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
      },
    ),
    collectionId: t.Optional(
      t.Union([
        t.String({
          description:
            "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
        }),
        t.Null(),
      ]),
    ),
    parentDocumentId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
        }),
        t.Null(),
      ]),
    ),
    publish: t.Optional(
      t.BooleanString({ description: 'Whether to publish the imported document' }),
    ),
  }),
  documentsImportResponse200: t.Object({
    data: t.Optional(DocumentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsImportResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsImportModel = {
  [k in keyof typeof DocumentsImportModel]: UnwrapSchema<(typeof DocumentsImportModel)[k]>
}
