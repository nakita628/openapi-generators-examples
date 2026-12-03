import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsDocumentsHandler = new Hono().post(
  '/collections.documents',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the collection.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
