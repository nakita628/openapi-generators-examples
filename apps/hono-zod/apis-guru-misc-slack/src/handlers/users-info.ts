import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersInfoHandler = new Hono().get(
  '/users.info',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      include_locale: z.stringbool().exactOptional(),
      user: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
