import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono().post(
  '/users/connect',
  tbValidator(
    'json',
    Type.Object(
      {
        email: Type.String({ minLength: 1 }),
        firstName: Type.String({ minLength: 1 }),
        lastName: Type.String({ minLength: 1 }),
        username: Type.String({ minLength: 1 }),
      },
      { description: '' },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
