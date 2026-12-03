import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmailTokenSchema, PasswordSchema } from '../components'

export const setpasswordHandler = new Hono().post(
  '/setpassword/',
  sValidator(
    'json',
    v.object({
      confpassword: v.intersect([
        v.pipe(v.any(), v.description('New user password (confirmation)')),
        PasswordSchema,
      ]),
      password: v.intersect([v.pipe(v.any(), v.description('New user password')), PasswordSchema]),
      token: EmailTokenSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
