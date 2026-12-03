import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const popularHandler = new Hono().get(
  '/popular/cars',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.Optional(Type.String()),
      state: Type.Optional(Type.String()),
      city_state: Type.Optional(Type.String()),
      car_type: Type.Union([Type.Literal('new'), Type.Literal('used')]),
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
