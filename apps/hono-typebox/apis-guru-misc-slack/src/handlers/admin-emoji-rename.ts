import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminEmojiRenameHandler = new Hono().post(
  '/admin.emoji.rename',
  tbValidator(
    'form',
    Type.Object({
      name: Type.String({
        description:
          'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
      new_name: Type.String({ description: 'The new name of the emoji.' }),
      token: Type.String({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
