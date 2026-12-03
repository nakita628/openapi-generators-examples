import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator(
    'query',
    Type.Object({
      package: Type.Optional(Type.String()),
      ip: Type.String(),
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      key: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
