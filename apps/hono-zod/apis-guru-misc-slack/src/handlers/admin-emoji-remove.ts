import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminEmojiRemoveHandler = new Hono().post(
  '/admin.emoji.remove',
  sValidator(
    'form',
    z.object({
      name: z
        .string()
        .meta({
          description:
            'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
