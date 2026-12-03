import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const timeHandler = new Hono().get(
  '/time',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(
        Type.Union([
          Type.Literal('json'),
          Type.Literal('jsonp'),
          Type.Literal('msgpack'),
          Type.Literal('html'),
        ]),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
