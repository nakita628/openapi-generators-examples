import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const voiceHandler = new Hono().post(
  '/voice',
  tbValidator(
    'query',
    Type.Object({
      to: Type.String(),
      text: Type.String({ maxLength: 10000 }),
      xml: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)])),
      from: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
