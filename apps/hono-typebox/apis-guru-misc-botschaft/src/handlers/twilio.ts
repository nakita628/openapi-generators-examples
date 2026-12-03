import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TwilioMessageRequestSchema } from '../components'

export const twilioHandler = new Hono()
  .get(
    '/twilio',
    tbValidator(
      'query',
      Type.Object({
        to: Type.String(),
        message: Type.Optional(Type.String()),
        base64_message: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/twilio',
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    tbValidator('json', TwilioMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
