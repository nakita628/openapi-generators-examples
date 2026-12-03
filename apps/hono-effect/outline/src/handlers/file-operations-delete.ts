import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fileOperationsDeleteHandler = new Hono().post(
  '/fileOperations.delete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the file operation.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
