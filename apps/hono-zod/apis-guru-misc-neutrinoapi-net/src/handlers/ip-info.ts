import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipInfoHandler = new Hono().get(
  '/ip-info',
  sValidator(
    'query',
    z.object({ ip: z.string(), 'reverse-lookup': z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
