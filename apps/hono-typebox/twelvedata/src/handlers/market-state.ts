import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const marketStateHandler = new Hono().get(
  '/market_state',
  tbValidator(
    'query',
    Type.Object({
      exchange: Type.Optional(Type.String()),
      code: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
