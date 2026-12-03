import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const documentsExportHandler = new Hono().post(
  '/documents.export',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        paperSize: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Paper size for PDF export (e.g., "A4", "Letter")',
          }),
        ),
        signedUrls: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'How long signed URLs should remain valid for attachment links (in seconds)',
          }),
        ),
        includeChildDocuments: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Whether to include child documents in the export. Using this option will always return a zip file.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
