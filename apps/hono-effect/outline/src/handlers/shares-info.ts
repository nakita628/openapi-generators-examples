import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sharesInfoHandler = new Hono().post(
  '/shares.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
          }),
        ),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Unique identifier for a document. One of id or documentId must be provided.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
