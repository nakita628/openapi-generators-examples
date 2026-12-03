import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  sValidator('query', z.object({ token: z.string(), email: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
