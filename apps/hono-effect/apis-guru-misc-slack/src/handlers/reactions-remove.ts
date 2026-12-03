import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const reactionsRemoveHandler = new Hono().post(
  '/reactions.remove',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Channel where the message to remove reaction from was posted.',
          }),
        ),
        file: Schema.optionalKey(
          Schema.String.annotate({ description: 'File to remove reaction from.' }),
        ),
        file_comment: Schema.optionalKey(
          Schema.String.annotate({ description: 'File comment to remove reaction from.' }),
        ),
        name: Schema.String.annotate({ description: 'Reaction (emoji) name.' }),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp of the message to remove reaction from.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
