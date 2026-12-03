import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  tbValidator(
    'query',
    Type.Object({
      period: Type.Optional(
        Type.Union([Type.Literal('monthly'), Type.Literal('weekly')], { default: 'monthly' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
