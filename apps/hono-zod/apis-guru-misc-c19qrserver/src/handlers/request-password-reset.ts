import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const requestPasswordResetHandler = new Hono().post(
  '/requestPasswordReset',
  sValidator(
    'json',
    z.object({
      email: z
        .string()
        .meta({
          description: 'The user whose password you want to reset',
          examples: ['user@example.com'],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
