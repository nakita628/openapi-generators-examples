import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  sValidator(
    'header',
    v.object({ 'svix-id': v.string(), 'svix-timestamp': v.string(), 'svix-signature': v.string() }),
  ),
  sValidator('json', v.string()),
  (c) => { throw new Error('Not implemented') },
)
