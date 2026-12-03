import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LoginSchema, TokenBodySchema } from '../components'

export const enterpriseHandler = new Hono()
  .post('/enterprise/auth/obtain/', sValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/enterprise/auth/refresh/',
    sValidator('json', type({ 'token?': TokenBodySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/revoke/',
    sValidator('json', type({ 'token?': TokenBodySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/verify/',
    sValidator('json', type({ 'token?': TokenBodySchema })),
    (c) => { throw new Error('Not implemented') },
  )
