import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logoutHandler = new Hono().post(
  '/logout',
  sValidator('query', z.object({ scope: z.enum(['global', 'local', 'others']).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
