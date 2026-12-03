import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rateLimitHandler = new Hono().get(
  '/rate_limit/',
  sValidator(
    'query',
    z.object({ api_context: z.string().exactOptional(), api_name: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
