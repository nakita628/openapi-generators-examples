import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      email: Type.String(),
      key: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
