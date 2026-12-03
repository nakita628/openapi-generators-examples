import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  tbValidator(
    'query',
    Type.Object({ forgotten_password_token: Type.String(), password: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
