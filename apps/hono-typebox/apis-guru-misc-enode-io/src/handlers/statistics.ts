import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statisticsHandler = new Hono().get(
  '/statistics/charging',
  tbValidator(
    'query',
    Type.Object({
      resolution: Type.Optional(
        Type.Union(
          [
            Type.Literal('HOUR'),
            Type.Literal('DAY'),
            Type.Literal('WEEK'),
            Type.Literal('MONTH'),
            Type.Literal('YEAR'),
          ],
          { default: 'DAY' },
        ),
      ),
      startDate: Type.String({ format: 'date' }),
      endDate: Type.Optional(Type.String({ format: 'date' })),
      vehicleId: Type.Optional(Type.String({ minLength: 1 })),
      chargingLocationId: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
