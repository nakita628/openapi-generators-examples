import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateInvitedUserSchemaSchema } from '../components'

export const inviteHandler = new Hono()
  .get('/invite/:token/validate', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/invite/:token/signup',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('json', CreateInvitedUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
