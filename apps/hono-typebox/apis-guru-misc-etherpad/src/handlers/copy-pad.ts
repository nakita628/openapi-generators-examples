import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const copyPadHandler = new Hono()
  .get(
    '/copyPad',
    tbValidator(
      'query',
      Type.Object({
        sourceID: Type.Optional(Type.String()),
        destinationID: Type.Optional(Type.String()),
        force: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/copyPad',
    tbValidator(
      'query',
      Type.Object({
        sourceID: Type.Optional(Type.String()),
        destinationID: Type.Optional(Type.String()),
        force: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
