import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  MetricEntitySchema,
  MetricsExploreCursorSchema,
  MetricsExploreRequestSchema,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/explore/entities',
    sValidator('query', z.object({ entity: MetricEntitySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metrics/explore',
    sValidator('query', z.object({ after: MetricsExploreCursorSchema.exactOptional() })),
    sValidator('json', MetricsExploreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/monthly-recurring-revenue',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/active-subscribers',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/monthly-recurring-revenue-change',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/revenue',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/refunds',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/chargebacks',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/checkout-conversion',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
