import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateInvitedUserSchemaSchema } from '../components'

export const inviteHandler = new Hono()
  .get('/invite/:token/validate', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/invite/:token/signup',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('json', CreateInvitedUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
