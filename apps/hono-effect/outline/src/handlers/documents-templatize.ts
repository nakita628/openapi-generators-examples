import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Identifier for the collection where the template should be created',
          }),
        ),
        publish: Schema.Boolean.annotate({
          description: 'Whether the new template should be published',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
