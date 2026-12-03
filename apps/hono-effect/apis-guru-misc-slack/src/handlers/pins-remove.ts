import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.String.annotate({ description: 'Channel where the item is pinned to.' }),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({ description: 'Timestamp of the message to un-pin.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
