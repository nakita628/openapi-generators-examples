import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MarketSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/calendar/:market',
    tbValidator('param', Type.Object({ market: MarketSchema })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date' })),
        end: Type.Optional(Type.String({ format: 'date' })),
        timezone: Type.Optional(Type.Literal('UTC')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/clock',
    tbValidator(
      'query',
      Type.Object({
        markets: Type.Optional(Type.String()),
        time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
