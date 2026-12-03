import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const smsHandler = new Hono().post(
  '/sms',
  tbValidator(
    'query',
    Type.Object({
      text: Type.String(),
      to: Type.String(),
      from: Type.Optional(Type.String()),
      foreign_id: Type.Optional(Type.String({ pattern: '^[A-Z|a-z|0-9|.|\\-|_|@]+' })),
      label: Type.Optional(Type.String({ pattern: '^[A-Z|a-z|0-9|.|\\-|_|@]+' })),
      udh: Type.Optional(Type.String()),
      delay: Type.Optional(Type.String()),
      debug: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      no_reload: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      unicode: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      flash: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      utf8: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      details: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      return_msg_id: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      json: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
      performance_tracking: Type.Optional(
        Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
