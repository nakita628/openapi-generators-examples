import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailsHandler = new Hono()
  .post(
    '/emails/unsubscribe',
    sValidator(
      'query',
      z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/unsubscribe/resubscribe',
    sValidator(
      'query',
      z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
