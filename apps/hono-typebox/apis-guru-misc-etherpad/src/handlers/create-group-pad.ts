import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const createGroupPadHandler = new Hono()
  .get(
    '/createGroupPad',
    tbValidator(
      'query',
      Type.Object({
        groupID: Type.Optional(Type.String()),
        padName: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupPad',
    tbValidator(
      'query',
      Type.Object({
        groupID: Type.Optional(Type.String()),
        padName: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
