import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminEmojiAddAliasHandler = new Hono().post(
  '/admin.emoji.addAlias',
  sValidator(
    'form',
    type({
      alias_for: type('string').describe('The alias of the emoji.'),
      name: type('string').describe(
        'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
