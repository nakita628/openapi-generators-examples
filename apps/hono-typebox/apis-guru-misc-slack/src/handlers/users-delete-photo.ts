import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersDeletePhotoHandler = new Hono().post(
  '/users.deletePhoto',
  tbValidator(
    'form',
    Type.Object({
      token: Type.String({
        description: 'Authentication token. Requires scope: `users.profile:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
