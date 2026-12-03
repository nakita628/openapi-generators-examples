import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    sValidator(
      'query',
      type({
        window: 'string',
        'costBasis?': "'allocation' | 'usage'",
        'aggregate?': 'string',
        'accumulate?': "'hour' | 'day' | 'week' | 'month'",
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inferenceCost/timeseries',
    sValidator(
      'query',
      type({
        window: 'string',
        accumulate: "'hour' | 'day' | 'week' | 'month'",
        'costBasis?': "'allocation' | 'usage'",
        'aggregate?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
