import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const accessRequestsDismissHandler = new Hono().post(
  '/accessRequests.dismiss',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the access request.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
