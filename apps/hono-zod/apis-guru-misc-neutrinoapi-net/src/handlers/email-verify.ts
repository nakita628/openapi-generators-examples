import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailVerifyHandler = new Hono().get(
  '/email-verify',
  sValidator(
    'query',
    z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
