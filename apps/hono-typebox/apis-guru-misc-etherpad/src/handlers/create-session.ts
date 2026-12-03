import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const createSessionHandler = new Hono()
  .get(
    '/createSession',
    tbValidator(
      'query',
      Type.Object({
        groupID: Type.Optional(Type.String()),
        authorID: Type.Optional(Type.String()),
        validUntil: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createSession',
    tbValidator(
      'query',
      Type.Object({
        groupID: Type.Optional(Type.String()),
        authorID: Type.Optional(Type.String()),
        validUntil: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
