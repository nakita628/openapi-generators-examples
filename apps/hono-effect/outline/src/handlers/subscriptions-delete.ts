import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const subscriptionsDeleteHandler = new Hono().post(
  '/subscriptions.delete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the subscription.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
