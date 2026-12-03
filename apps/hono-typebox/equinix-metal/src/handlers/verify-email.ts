import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VerifyEmailSchema } from '../components'

export const verifyEmailHandler = new Hono()
  .put(
    '/verify-email',
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', VerifyEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify-email',
    tbValidator(
      'query',
      Type.Object({ login: Type.String(), include: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
