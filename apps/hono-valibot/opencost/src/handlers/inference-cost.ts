import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    sValidator(
      'query',
      v.object({
        window: v.string(),
        costBasis: v.optional(v.picklist(['allocation', 'usage']), 'allocation'),
        aggregate: v.optional(v.string()),
        accumulate: v.optional(v.picklist(['hour', 'day', 'week', 'month'])),
        filter: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inferenceCost/timeseries',
    sValidator(
      'query',
      v.object({
        window: v.string(),
        accumulate: v.picklist(['hour', 'day', 'week', 'month']),
        costBasis: v.optional(v.picklist(['allocation', 'usage']), 'allocation'),
        aggregate: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
