import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attachmentsCreateHandler = new Hono().post(
  '/attachments.create',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'Name of the file attachment.',
          jsonSchemaExamples: ['image.png'],
        }),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the associated document, if any.',
          }),
        ),
        contentType: Schema.String.annotate({
          description: 'MIME type of the file attachment.',
          jsonSchemaExamples: ['image/png'],
        }),
        size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'Size of the file attachment in bytes.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
