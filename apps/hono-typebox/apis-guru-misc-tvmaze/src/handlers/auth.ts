import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authHandler = new Hono()
  .post(
    '/auth/poll',
    tbValidator('json', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/start',
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.String({ description: "The user's email address" })),
        email_confirmation: Type.Optional(
          Type.Boolean({
            description: 'Whether to email the user a confirmation link',
            default: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/validate', (c) => { throw new Error('Not implemented') })
