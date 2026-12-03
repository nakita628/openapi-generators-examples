import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscriptionHandler = new Hono().get(
  '/subscription',
  sValidator(
    'query',
    z.object({ limit: z.string().exactOptional(), continuation_token: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
