import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const starsCreateHandler = new Hono().post(
  '/stars.create',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        documentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
          }),
        ),
        collectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        index: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
