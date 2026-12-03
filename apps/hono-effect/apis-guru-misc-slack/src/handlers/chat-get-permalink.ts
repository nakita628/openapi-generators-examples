import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, channel: Schema.String, message_ts: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
