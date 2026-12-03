import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const chargeMetricsHandler = new Hono()
  .get(
    '/charge-metrics/data/charge-metrics',
    tbValidator(
      'query',
      Type.Object({
        fromTimestamp: Type.String({ format: 'date-time' }),
        toTimestamp: Type.String({ format: 'date-time' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        accept: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charge-metrics/data/charge-metrics-discount-allocation-detail',
    tbValidator(
      'query',
      Type.Object({
        fromTimestamp: Type.String({ format: 'date-time' }),
        toTimestamp: Type.String({ format: 'date-time' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        accept: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
