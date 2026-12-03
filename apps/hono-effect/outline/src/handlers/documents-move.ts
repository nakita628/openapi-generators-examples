import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsMoveHandler = new Hono().post(
  '/documents.move',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          jsonSchemaExamples: ['hDYep1TPAM'],
        }),
        collectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        parentDocumentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        index: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The position index in the collection structure' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
