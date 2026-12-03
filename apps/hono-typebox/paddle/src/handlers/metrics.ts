import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  MetricEntitySchema,
  MetricsExploreCursorSchema,
  MetricsExploreRequestSchema,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/explore/entities',
    tbValidator('query', Type.Object({ entity: Type.Optional(MetricEntitySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metrics/explore',
    tbValidator('query', Type.Object({ after: Type.Optional(MetricsExploreCursorSchema) })),
    tbValidator('json', MetricsExploreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/monthly-recurring-revenue',
    tbValidator(
      'query',
      Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/active-subscribers',
    tbValidator(
      'query',
      Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/monthly-recurring-revenue-change',
    tbValidator(
      'query',
      Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/revenue',
    tbValidator(
      'query',
      Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/refunds',
    tbValidator(
      'query',
      Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/chargebacks',
    tbValidator(
      'query',
      Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/checkout-conversion',
    tbValidator(
      'query',
      Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
