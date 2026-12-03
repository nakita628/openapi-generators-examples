import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersIdentityHandler = new Hono().get(
  '/users.identity',
  sValidator('query', z.object({ token: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
