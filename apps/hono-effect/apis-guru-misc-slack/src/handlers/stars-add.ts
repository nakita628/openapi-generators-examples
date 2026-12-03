import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const starsAddHandler = new Hono().post(
  '/stars.add',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
          }),
        ),
        file: Schema.optionalKey(Schema.String.annotate({ description: 'File to add star to.' })),
        file_comment: Schema.optionalKey(
          Schema.String.annotate({ description: 'File comment to add star to.' }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({ description: 'Timestamp of the message to add star to.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
