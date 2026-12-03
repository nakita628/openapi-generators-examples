import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const commentsResolveHandler = new Hono().post(
  '/comments.resolve',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the comment.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
