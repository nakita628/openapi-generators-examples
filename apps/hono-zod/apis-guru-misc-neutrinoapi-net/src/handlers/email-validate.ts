import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailValidateHandler = new Hono().get(
  '/email-validate',
  sValidator(
    'query',
    z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
