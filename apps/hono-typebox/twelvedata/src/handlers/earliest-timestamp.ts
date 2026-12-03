import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntervalEnumSchema } from '../components'

export const earliestTimestampHandler = new Hono().get(
  '/earliest_timestamp',
  tbValidator(
    'query',
    Type.Object({
      symbol: Type.Optional(Type.String()),
      figi: Type.Optional(Type.String()),
      isin: Type.Optional(Type.String()),
      cusip: Type.Optional(Type.String()),
      interval: IntervalEnumSchema,
      exchange: Type.Optional(Type.String()),
      mic_code: Type.Optional(Type.String()),
      timezone: Type.Optional(Type.String({ default: 'Exchange' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
