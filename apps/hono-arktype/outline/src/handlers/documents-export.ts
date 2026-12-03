import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsExportHandler = new Hono().post(
  '/documents.export',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'paperSize?': type('string').describe('Paper size for PDF export (e.g., "A4", "Letter")'),
      'signedUrls?': type('number').describe(
        'How long signed URLs should remain valid for attachment links (in seconds)',
      ),
      'includeChildDocuments?': type('boolean').describe(
        'Whether to include child documents in the export. Using this option will always return a zip file.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
