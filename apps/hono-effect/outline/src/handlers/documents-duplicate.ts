import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsDuplicateHandler = new Hono().post(
  '/documents.duplicate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        title: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'New title for the duplicated document' }),
        ),
        recursive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether child documents should also be duplicated',
          }),
        ),
        publish: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the new document should be published' }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the collection the document should be copied to',
          }),
        ),
        parentDocumentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the parent document the document should be copied to',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
