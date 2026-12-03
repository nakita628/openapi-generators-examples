import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersDeletePhotoHandler = new Hono().post(
  '/users.deletePhoto',
  sValidator(
    'form',
    z.object({
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `users.profile:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
