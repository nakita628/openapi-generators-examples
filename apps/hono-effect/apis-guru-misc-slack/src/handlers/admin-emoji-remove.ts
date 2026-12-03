import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminEmojiRemoveHandler = new Hono().post(
  '/admin.emoji.remove',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.annotate({
          description:
            'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `admin.teams:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
