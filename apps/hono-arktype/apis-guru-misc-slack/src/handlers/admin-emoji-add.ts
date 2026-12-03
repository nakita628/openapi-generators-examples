import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminEmojiAddHandler = new Hono().post(
  '/admin.emoji.add',
  sValidator(
    'form',
    type({
      name: type('string').describe(
        'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
      url: type('string').describe(
        'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
