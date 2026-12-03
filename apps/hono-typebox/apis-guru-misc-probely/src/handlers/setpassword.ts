import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmailTokenSchema, PasswordSchema } from '../components'

export const setpasswordHandler = new Hono().post(
  '/setpassword/',
  tbValidator(
    'json',
    Type.Object({
      confpassword: Type.Intersect([
        Type.Any({ description: 'New user password (confirmation)' }),
        PasswordSchema,
      ]),
      password: Type.Intersect([Type.Any({ description: 'New user password' }), PasswordSchema]),
      token: EmailTokenSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
