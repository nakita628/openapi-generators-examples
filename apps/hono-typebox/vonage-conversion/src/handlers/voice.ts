import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const voiceHandler = new Hono().post(
  '/voice',
  tbValidator(
    'query',
    Type.Object({
      'message-id': Type.String(),
      delivered: Type.Union([
        Type.Literal(true),
        Type.Literal(false),
        Type.Literal(0),
        Type.Literal(1),
      ]),
      timestamp: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
