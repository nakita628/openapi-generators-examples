import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UserIdSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/initiatePasswordReset/:userId/:firstTimeReset',
    tbValidator(
      'param',
      Type.Object({
        userId: UserIdSchema,
        firstTimeReset: Type.Union([Type.Literal('0'), Type.Literal('1')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/totp_delete/:userId',
    tbValidator('param', Type.Object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
