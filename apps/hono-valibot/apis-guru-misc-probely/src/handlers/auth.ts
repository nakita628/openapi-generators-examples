import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LoginSchema, TokenBodySchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/obtain/', sValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/refresh/',
    sValidator('json', v.partial(v.object({ token: TokenBodySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/revoke/',
    sValidator('json', v.partial(v.object({ token: TokenBodySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/verify/',
    sValidator('json', v.partial(v.object({ token: TokenBodySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
