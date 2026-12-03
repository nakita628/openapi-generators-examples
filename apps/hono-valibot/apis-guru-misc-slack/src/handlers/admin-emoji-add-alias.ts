import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminEmojiAddAliasHandler = new Hono().post(
  '/admin.emoji.addAlias',
  sValidator(
    'form',
    v.object({
      alias_for: v.pipe(v.string(), v.description('The alias of the emoji.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `admin.teams:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
