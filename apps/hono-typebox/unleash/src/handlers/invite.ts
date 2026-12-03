import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateInvitedUserSchemaSchema } from '../components'

export const inviteHandler = new Hono()
  .get(
    '/invite/:token/validate',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invite/:token/signup',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('json', CreateInvitedUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
