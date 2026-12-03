import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmailTokenSchema, PasswordSchema } from '../components'

export const setpasswordHandler = new Hono().post(
  '/setpassword/',
  sValidator(
    'json',
    type({
      confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
        PasswordSchema,
      ),
      password: type(type('unknown').describe('New user password')).and(PasswordSchema),
      token: EmailTokenSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
