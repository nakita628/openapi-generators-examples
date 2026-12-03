import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  sValidator(
    'json',
    z.object({
      guid: z
        .string()
        .meta({
          description: 'The password reset code',
          examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
        })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'The new password', examples: ['hunter3'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
