import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const conversationsRenameHandler = new Hono().post(
  '/conversations.rename',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({ description: 'ID of conversation to rename' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'New name for conversation.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
