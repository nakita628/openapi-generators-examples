import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminEmojiAddAliasHandler = new Hono().post(
  '/admin.emoji.addAlias',
  sValidator(
    'form',
    z.object({
      alias_for: z.string().meta({ description: 'The alias of the emoji.' }),
      name: z
        .string()
        .meta({
          description:
            'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
