import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartValidateJsonHandler = new Hono().get(
  '/cart.validate.json',
  sValidator(
    'query',
    z.object({ validate_version: z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
