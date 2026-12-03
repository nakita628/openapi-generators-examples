import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator(
      'form',
      z.object({
        otp: z
          .string()
          .meta({
            description: 'If this user has a 2FA device, provide its OTP or code here.',
            examples: ['123456'],
          })
          .exactOptional(),
        partial_session_id: z
          .string()
          .meta({ description: 'Identifier for a partially-completed login' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password for sign in', examples: ['password'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'Username to sign in as', examples: ['username'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sessions', (c) => { throw new Error('Not implemented') })
