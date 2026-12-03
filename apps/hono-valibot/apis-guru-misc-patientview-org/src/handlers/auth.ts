import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CredentialsSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', CredentialsSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/logout/:token', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/:token/basicuserinformation',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
