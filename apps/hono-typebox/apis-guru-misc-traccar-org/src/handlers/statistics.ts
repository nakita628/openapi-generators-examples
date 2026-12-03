import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statisticsHandler = new Hono().get(
  '/statistics',
  tbValidator(
    'query',
    Type.Object({
      from: Type.String({ format: 'date-time' }),
      to: Type.String({ format: 'date-time' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
