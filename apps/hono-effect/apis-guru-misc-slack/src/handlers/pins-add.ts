import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pinsAddHandler = new Hono().post(
  '/pins.add',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.String.annotate({ description: 'Channel to pin the item in.' }),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({ description: 'Timestamp of the message to pin.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
