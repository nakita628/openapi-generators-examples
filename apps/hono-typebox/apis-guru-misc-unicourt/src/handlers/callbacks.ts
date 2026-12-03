import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const callbacksHandler = new Hono().get(
  '/callbacks',
  tbValidator(
    'query',
    Type.Object({
      date: Type.Optional(Type.String({ format: 'date-time', minLength: 25, maxLength: 25 })),
      status: Type.Optional(
        Type.Union([
          Type.Literal('IN_PROGRESS'),
          Type.Literal('COMPLETE'),
          Type.Literal('FAILURE'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
