import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminEmojiAddAliasHandler = new Hono().post(
  '/admin.emoji.addAlias',
  tbValidator(
    'form',
    Type.Object({
      alias_for: Type.String({ description: 'The alias of the emoji.' }),
      name: Type.String({
        description:
          'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
      token: Type.String({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
