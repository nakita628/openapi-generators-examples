import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const conversationsUnarchiveHandler = new Hono().post(
  '/conversations.unarchive',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({ description: 'ID of conversation to unarchive' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
