import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        ),
        shareId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Unique identifier for a document share, a shareId may be used in place of a document UUID',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
