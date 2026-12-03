import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const setPublicStatusHandler = new Hono()
  .get(
    '/setPublicStatus',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        publicStatus: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setPublicStatus',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        publicStatus: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
