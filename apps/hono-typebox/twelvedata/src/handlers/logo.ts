import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const logoHandler = new Hono().get(
  '/logo',
  tbValidator(
    'query',
    Type.Object({
      symbol: Type.String(),
      exchange: Type.Optional(Type.String()),
      mic_code: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
