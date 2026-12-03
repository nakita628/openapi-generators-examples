import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LoginSchema, TokenBodySchema } from '../components'

export const enterpriseHandler = new Hono()
  .post('/enterprise/auth/obtain/', tbValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/enterprise/auth/refresh/',
    tbValidator('json', Type.Object({ token: Type.Optional(TokenBodySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/revoke/',
    tbValidator('json', Type.Object({ token: Type.Optional(TokenBodySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/verify/',
    tbValidator('json', Type.Object({ token: Type.Optional(TokenBodySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
