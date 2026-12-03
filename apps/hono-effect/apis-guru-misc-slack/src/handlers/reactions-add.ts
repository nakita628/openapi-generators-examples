import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const reactionsAddHandler = new Hono().post(
  '/reactions.add',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.String.annotate({
          description: 'Channel where the message to add reaction to was posted.',
        }),
        name: Schema.String.annotate({ description: 'Reaction (emoji) name.' }),
        timestamp: Schema.String.annotate({
          description: 'Timestamp of the message to add reaction to.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
