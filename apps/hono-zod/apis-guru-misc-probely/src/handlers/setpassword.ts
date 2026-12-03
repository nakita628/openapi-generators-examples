import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmailTokenSchema, PasswordSchema } from '../components'

export const setpasswordHandler = new Hono().post(
  '/setpassword/',
  sValidator(
    'json',
    z.object({
      confpassword: z.intersection(
        z.any().meta({ description: 'New user password (confirmation)' }),
        PasswordSchema,
      ),
      password: z.intersection(z.any().meta({ description: 'New user password' }), PasswordSchema),
      token: EmailTokenSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
