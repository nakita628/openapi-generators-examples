import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHistory',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
