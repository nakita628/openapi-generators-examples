import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    sValidator(
      'query',
      z.object({
        window: z.string(),
        costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
        aggregate: z.string().exactOptional(),
        accumulate: z.enum(['hour', 'day', 'week', 'month']).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inferenceCost/timeseries',
    sValidator(
      'query',
      z.object({
        window: z.string(),
        accumulate: z.enum(['hour', 'day', 'week', 'month']),
        costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
        aggregate: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
