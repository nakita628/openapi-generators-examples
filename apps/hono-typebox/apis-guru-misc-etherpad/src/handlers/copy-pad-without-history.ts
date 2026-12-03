import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const copyPadWithoutHistoryHandler = new Hono()
  .get(
    '/copyPadWithoutHistory',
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
    '/copyPadWithoutHistory',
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
