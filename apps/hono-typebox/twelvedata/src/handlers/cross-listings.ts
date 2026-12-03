import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const crossListingsHandler = new Hono().get(
  '/cross_listings',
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
