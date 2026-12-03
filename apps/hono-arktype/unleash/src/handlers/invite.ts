import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateInvitedUserSchemaSchema } from '../components'

export const inviteHandler = new Hono()
  .get('/invite/:token/validate', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/invite/:token/signup',
    sValidator('param', type({ token: 'string' })),
    sValidator('json', CreateInvitedUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
