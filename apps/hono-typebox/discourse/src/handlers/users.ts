import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  tbValidator('param', Type.Object({ token: Type.String() })),
  tbValidator(
    'json',
    Type.Object(
      { username: Type.String(), password: Type.String() },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
