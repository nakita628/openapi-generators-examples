import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminEmojiRenameHandler = new Hono().post(
  '/admin.emoji.rename',
  sValidator(
    'form',
    z.object({
      name: z
        .string()
        .meta({
          description:
            'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
      new_name: z.string().meta({ description: 'The new name of the emoji.' }),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
