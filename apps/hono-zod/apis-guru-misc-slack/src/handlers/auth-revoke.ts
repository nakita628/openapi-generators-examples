import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authRevokeHandler = new Hono().get(
  '/auth.revoke',
  sValidator('query', z.object({ token: z.string(), test: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
