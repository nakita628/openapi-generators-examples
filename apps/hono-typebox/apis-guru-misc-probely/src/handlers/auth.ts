import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LoginSchema, TokenBodySchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/obtain/', tbValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/refresh/',
    tbValidator('json', Type.Object({ token: Type.Optional(TokenBodySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/revoke/',
    tbValidator('json', Type.Object({ token: Type.Optional(TokenBodySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/verify/',
    tbValidator('json', Type.Object({ token: Type.Optional(TokenBodySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
