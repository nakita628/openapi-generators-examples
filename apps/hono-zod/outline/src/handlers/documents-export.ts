import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsExportHandler = new Hono().post(
  '/documents.export',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      paperSize: z
        .string()
        .meta({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' })
        .exactOptional(),
      signedUrls: z
        .number()
        .meta({
          description: 'How long signed URLs should remain valid for attachment links (in seconds)',
        })
        .exactOptional(),
      includeChildDocuments: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether to include child documents in the export. Using this option will always return a zip file.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
