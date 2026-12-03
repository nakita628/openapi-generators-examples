import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const documentsExportHandler = new Hono().post(
  '/documents.export',
  sValidator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      ),
      paperSize: v.optional(
        v.pipe(v.string(), v.description('Paper size for PDF export (e.g., "A4", "Letter")')),
      ),
      signedUrls: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'How long signed URLs should remain valid for attachment links (in seconds)',
          ),
        ),
      ),
      includeChildDocuments: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether to include child documents in the export. Using this option will always return a zip file.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
