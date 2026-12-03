import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminEmojiRemoveHandler = new Hono().post(
  '/admin.emoji.remove',
  tbValidator(
    'form',
    Type.Object({
      name: Type.String({
        description:
          'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
      token: Type.String({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
