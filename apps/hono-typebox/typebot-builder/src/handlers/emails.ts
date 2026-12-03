import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const emailsHandler = new Hono()
  .post(
    '/emails/unsubscribe',
    tbValidator(
      'query',
      Type.Object({ email: Type.Optional(Type.String()), token: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/unsubscribe/resubscribe',
    tbValidator(
      'query',
      Type.Object({ email: Type.Optional(Type.String()), token: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
