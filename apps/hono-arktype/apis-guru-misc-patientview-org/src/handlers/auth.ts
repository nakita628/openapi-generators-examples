import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CredentialsSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', CredentialsSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/logout/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/:token/basicuserinformation',
    sValidator('param', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
