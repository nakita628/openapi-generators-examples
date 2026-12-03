import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminEmojiRenameHandler = new Hono().post(
  '/admin.emoji.rename',
  sValidator(
    'form',
    type({
      name: type('string').describe(
        'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      new_name: type('string').describe('The new name of the emoji.'),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
