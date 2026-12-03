import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const appendChatMessageHandler = new Hono()
  .get(
    '/appendChatMessage',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        authorID: Type.Optional(Type.String()),
        time: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendChatMessage',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        authorID: Type.Optional(Type.String()),
        time: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
