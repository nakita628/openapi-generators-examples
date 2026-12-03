import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  sValidator(
    'header',
    z.object({ 'svix-id': z.string(), 'svix-timestamp': z.string(), 'svix-signature': z.string() }),
  ),
  sValidator('json', z.string()),
  (c) => { throw new Error('Not implemented') },
)
