import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsExportHandler = new Hono().post(
  '/documents.export',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      paperSize: Type.Optional(
        Type.String({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' }),
      ),
      signedUrls: Type.Optional(
        Type.Number({
          description: 'How long signed URLs should remain valid for attachment links (in seconds)',
        }),
      ),
      includeChildDocuments: Type.Optional(
        Type.Boolean({
          description:
            'Whether to include child documents in the export. Using this option will always return a zip file.',
          default: false,
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
