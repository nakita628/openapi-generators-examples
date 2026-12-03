import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    tbValidator(
      'query',
      Type.Object({
        window: Type.String(),
        costBasis: Type.Optional(
          Type.Union([Type.Literal('allocation'), Type.Literal('usage')], {
            default: 'allocation',
          }),
        ),
        aggregate: Type.Optional(Type.String()),
        accumulate: Type.Optional(
          Type.Union([
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
          ]),
        ),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inferenceCost/timeseries',
    tbValidator(
      'query',
      Type.Object({
        window: Type.String(),
        accumulate: Type.Union([
          Type.Literal('hour'),
          Type.Literal('day'),
          Type.Literal('week'),
          Type.Literal('month'),
        ]),
        costBasis: Type.Optional(
          Type.Union([Type.Literal('allocation'), Type.Literal('usage')], {
            default: 'allocation',
          }),
        ),
        aggregate: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
