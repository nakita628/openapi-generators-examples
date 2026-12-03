import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CredentialsSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', CredentialsSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/logout/:token', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/:token/basicuserinformation',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
