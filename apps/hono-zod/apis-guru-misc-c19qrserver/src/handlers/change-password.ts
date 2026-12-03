import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  sValidator(
    'json',
    z.object({
      old_password: z
        .string()
        .meta({ description: 'The old (current) password', examples: ['hunter3'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'The new password', examples: ['hunter4'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
