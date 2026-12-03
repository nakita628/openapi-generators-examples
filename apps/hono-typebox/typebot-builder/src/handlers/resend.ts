import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  tbValidator(
    'header',
    Type.Object({
      'svix-id': Type.String(),
      'svix-timestamp': Type.String(),
      'svix-signature': Type.String(),
    }),
  ),
  tbValidator('json', Type.String()),
  (c) => { throw new Error('Not implemented') },
)
