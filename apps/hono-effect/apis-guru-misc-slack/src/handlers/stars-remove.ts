import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
          }),
        ),
        file: Schema.optionalKey(
          Schema.String.annotate({ description: 'File to remove star from.' }),
        ),
        file_comment: Schema.optionalKey(
          Schema.String.annotate({ description: 'File comment to remove star from.' }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({ description: 'Timestamp of the message to remove star from.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
