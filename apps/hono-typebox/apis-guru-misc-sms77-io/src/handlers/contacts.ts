import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Literal('read'),
        json: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Union([Type.Literal('del'), Type.Literal('write')]),
        json: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
        id: Type.Optional(Type.String()),
        nick: Type.Optional(Type.String()),
        empfaenger: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
