import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const environmentHandler = new Hono().post(
  '/environment/webhook-signing-key/rotate',
  sValidator(
    'json',
    z.strictObject({
      webhook_signing_key: z
        .uuid()
        .regex(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
        )
        .meta({
          description:
            'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
          examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
