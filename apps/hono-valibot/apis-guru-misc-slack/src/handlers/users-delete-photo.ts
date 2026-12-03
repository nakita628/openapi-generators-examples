import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersDeletePhotoHandler = new Hono().post(
  '/users.deletePhoto',
  sValidator(
    'form',
    v.object({
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `users.profile:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
