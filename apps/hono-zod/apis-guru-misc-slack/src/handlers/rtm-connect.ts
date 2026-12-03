import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rtmConnectHandler = new Hono().get(
  '/rtm.connect',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      batch_presence_aware: z.stringbool().exactOptional(),
      presence_sub: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
