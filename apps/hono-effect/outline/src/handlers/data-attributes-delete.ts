import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dataAttributesDeleteHandler = new Hono().post(
  '/dataAttributes.delete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the data attribute.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
