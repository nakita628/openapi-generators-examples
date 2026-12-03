import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        documentId: Schema.String.annotate({
          description:
            'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        }),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description:
              'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
          }),
        ),
        index: Schema.optionalKey(
          Schema.String.annotate({
            description: 'An optional fractional index to control the position of the pin.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
