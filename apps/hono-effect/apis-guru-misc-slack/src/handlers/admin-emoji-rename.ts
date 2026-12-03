import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminEmojiRenameHandler = new Hono().post(
  '/admin.emoji.rename',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.annotate({
          description:
            'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
        new_name: Schema.String.annotate({ description: 'The new name of the emoji.' }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `admin.teams:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
