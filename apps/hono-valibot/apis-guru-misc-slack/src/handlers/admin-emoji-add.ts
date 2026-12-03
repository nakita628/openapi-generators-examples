import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminEmojiAddHandler = new Hono().post(
  '/admin.emoji.add',
  sValidator(
    'form',
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `admin.teams:write`'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
