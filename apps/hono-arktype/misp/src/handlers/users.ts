import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserIdSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/initiatePasswordReset/:userId/:firstTimeReset',
    sValidator('param', type({ userId: UserIdSchema, firstTimeReset: "'0' | '1'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/totp_delete/:userId',
    sValidator('param', type({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
