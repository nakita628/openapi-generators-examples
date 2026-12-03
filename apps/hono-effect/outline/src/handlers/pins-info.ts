import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pinsInfoHandler = new Hono().post(
  '/pins.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        documentId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the pinned document.',
        }),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
