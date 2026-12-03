import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserIdSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/initiatePasswordReset/:userId/:firstTimeReset',
    sValidator('param', z.object({ userId: UserIdSchema, firstTimeReset: z.enum(['0', '1']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/totp_delete/:userId',
    sValidator('param', z.object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
