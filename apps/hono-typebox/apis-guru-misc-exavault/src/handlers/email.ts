import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const emailHandler = new Hono()
  .post(
    '/email/referral',
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        emails: Type.Array(Type.String({ format: 'email' })),
        message: Type.String({
          examples: [
            'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
          ],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/welcome/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
