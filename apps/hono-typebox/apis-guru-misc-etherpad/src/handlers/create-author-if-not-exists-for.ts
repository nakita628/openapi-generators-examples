import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const createAuthorIfNotExistsForHandler = new Hono()
  .get(
    '/createAuthorIfNotExistsFor',
    tbValidator(
      'query',
      Type.Object({
        authorMapper: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createAuthorIfNotExistsFor',
    tbValidator(
      'query',
      Type.Object({
        authorMapper: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
