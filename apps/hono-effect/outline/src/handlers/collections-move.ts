import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsMoveHandler = new Hono().post(
  '/collections.move',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the collection.',
        }),
        index: Schema.String.annotate({
          description:
            'The fractional index to move the collection to, used for ordering in the sidebar.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
