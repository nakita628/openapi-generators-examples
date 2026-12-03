import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminEmojiAddHandler = new Hono().post(
  '/admin.emoji.add',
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
      url: Type.String({
        description:
          'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
