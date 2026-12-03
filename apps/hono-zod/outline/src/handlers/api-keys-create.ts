import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiKeysCreateHandler = new Hono().post(
  '/apiKeys.create',
  sValidator(
    'json',
    z.object({
      name: z.string().max(255).meta({ description: 'A name to identify the API key.' }),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'An optional date and time when the key should expire.' })
        .exactOptional(),
      scope: z
        .array(z.string())
        .meta({
          description: 'An optional list of scopes to restrict which endpoints the key can access.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
