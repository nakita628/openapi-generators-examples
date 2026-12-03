import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LoginSchema, TokenBodySchema } from '../components'

export const enterpriseHandler = new Hono()
  .post('/enterprise/auth/obtain/', sValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/enterprise/auth/refresh/',
    sValidator('json', z.object({ token: TokenBodySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/revoke/',
    sValidator('json', z.object({ token: TokenBodySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/verify/',
    sValidator('json', z.object({ token: TokenBodySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
