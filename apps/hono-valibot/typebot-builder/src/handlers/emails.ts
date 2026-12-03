import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailsHandler = new Hono()
  .post(
    '/emails/unsubscribe',
    sValidator('query', v.partial(v.object({ email: v.string(), token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/unsubscribe/resubscribe',
    sValidator('query', v.partial(v.object({ email: v.string(), token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
