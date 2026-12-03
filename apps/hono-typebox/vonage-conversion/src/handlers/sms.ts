import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const smsHandler = new Hono().post(
  '/sms',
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
