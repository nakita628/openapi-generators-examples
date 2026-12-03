import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserIdSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/initiatePasswordReset/:userId/:firstTimeReset',
    sValidator('param', v.object({ userId: UserIdSchema, firstTimeReset: v.picklist(['0', '1']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/totp_delete/:userId',
    sValidator('param', v.object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
