import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersProfileGetHandler = new Hono().get(
  '/users.profile.get',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      include_labels: z.stringbool().exactOptional(),
      user: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
