import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inviteHandler = new Hono().post(
  '/invite',
  sValidator('json', z.object({ email: z.string(), data: z.object({}).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
