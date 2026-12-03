import { t, type UnwrapSchema } from 'elysia'

export const DocumentsExportModel = {
  documentsExportBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    paperSize: t.Optional(
      t.String({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' }),
    ),
    signedUrls: t.Optional(
      t.Number({
        description: 'How long signed URLs should remain valid for attachment links (in seconds)',
      }),
    ),
    includeChildDocuments: t.Optional(
      t.Boolean({
        description:
          'Whether to include child documents in the export. Using this option will always return a zip file.',
        default: false,
      }),
    ),
  }),
  documentsExportResponse200: t.Object({
    data: t.Optional(t.String({ description: 'The document content in Markdown formatting' })),
  }),
  documentsExportResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsExportModel = {
  [k in keyof typeof DocumentsExportModel]: UnwrapSchema<(typeof DocumentsExportModel)[k]>
}
