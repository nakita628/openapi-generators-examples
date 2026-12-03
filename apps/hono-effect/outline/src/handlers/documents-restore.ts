import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsRestoreHandler = new Hono().post(
  '/documents.restore',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          jsonSchemaExamples: ['hDYep1TPAM'],
        }),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the collection to restore the document to.',
          }),
        ),
        revisionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the revision to restore to.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
