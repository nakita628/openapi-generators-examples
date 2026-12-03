import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CredentialsSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', tbValidator('json', CredentialsSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/logout/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/:token/basicuserinformation',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
