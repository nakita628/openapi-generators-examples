import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventHandler = new Hono().get(
  '/event',
  tbValidator(
    'query',
    Type.Object({
      from: Type.Optional(Type.String({ format: 'date-time' })),
      to: Type.Optional(Type.String({ format: 'date-time' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
