import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emailsHandler = new Hono()
  .post(
    '/emails/unsubscribe',
    sValidator('query', type({ 'email?': 'string', 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/unsubscribe/resubscribe',
    sValidator('query', type({ 'email?': 'string', 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
