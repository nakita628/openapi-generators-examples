import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersActivateHandler = new Hono().post(
  '/users.activate',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the user.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
