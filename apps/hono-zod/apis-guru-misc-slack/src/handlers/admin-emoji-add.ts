import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminEmojiAddHandler = new Hono().post(
  '/admin.emoji.add',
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
      url: z
        .string()
        .meta({
          description:
            'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
