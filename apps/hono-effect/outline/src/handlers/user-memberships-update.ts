import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userMembershipsUpdateHandler = new Hono().post(
  '/userMemberships.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the membership.',
        }),
        index: Schema.String.annotate({
          description: 'The fractional index to move the document to in the sidebar.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
