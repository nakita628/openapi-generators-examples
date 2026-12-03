import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The remote URL to fetch the file from.',
        }),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the associated document, if any.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'An optional client-generated identifier for the attachment.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
