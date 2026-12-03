import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RangeSplitsEnumSchema } from '../components'

export const splitsHandler = new Hono().get(
  '/splits',
  tbValidator(
    'query',
    Type.Object({
      symbol: Type.Optional(Type.String()),
      figi: Type.Optional(Type.String()),
      isin: Type.Optional(Type.String()),
      cusip: Type.Optional(Type.String()),
      exchange: Type.Optional(Type.String()),
      mic_code: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
      range: Type.Optional(RangeSplitsEnumSchema),
      start_date: Type.Optional(Type.String()),
      end_date: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
