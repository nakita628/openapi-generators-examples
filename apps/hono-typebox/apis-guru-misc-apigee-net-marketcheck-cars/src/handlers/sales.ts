import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const salesHandler = new Hono().get(
  '/sales/car',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.Optional(Type.String()),
      car_type: Type.Optional(
        Type.Union([Type.Literal('new'), Type.Literal('used')], { default: 'used' }),
      ),
      make: Type.Optional(Type.String()),
      mm: Type.Optional(Type.String()),
      ymm: Type.Optional(Type.String()),
      ymmt: Type.Optional(Type.String()),
      taxonomy_vin: Type.Optional(Type.String()),
      state: Type.Optional(Type.String()),
      city_state: Type.Optional(Type.String()),
      vin: Type.Optional(Type.String()),
      country: Type.Optional(
        Type.Union(
          [Type.Literal('us'), Type.Literal('ca'), Type.Literal('US'), Type.Literal('CA')],
          { default: 'us' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
