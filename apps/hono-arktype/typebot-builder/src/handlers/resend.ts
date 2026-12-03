import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  sValidator(
    'header',
    type({ 'svix-id': 'string', 'svix-timestamp': 'string', 'svix-signature': 'string' }),
  ),
  sValidator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
