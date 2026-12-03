import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountVerifyHandler = new Hono()
  .put(
    '/account-verify/send',
    tbValidator(
      'json',
      Type.Object(
        {
          country: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          user_phone: Type.Optional(Type.String()),
        },
        { examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account-verify/verify/:activation_token',
    tbValidator('param', Type.Object({ activation_token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
