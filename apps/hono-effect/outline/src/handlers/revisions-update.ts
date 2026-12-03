import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the revision.',
        }),
        name: Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({
          description: 'The name of the revision, or `null` to remove an existing name.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
