import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersDeletePhotoHandler = new Hono().post(
  '/users.deletePhoto',
  sValidator(
    'form',
    type({
      token: type('string').describe('Authentication token. Requires scope: `users.profile:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
