import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LoginSchema, TokenBodySchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/obtain/', sValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/refresh/',
    sValidator('json', z.object({ token: TokenBodySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/revoke/',
    sValidator('json', z.object({ token: TokenBodySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/verify/',
    sValidator('json', z.object({ token: TokenBodySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
