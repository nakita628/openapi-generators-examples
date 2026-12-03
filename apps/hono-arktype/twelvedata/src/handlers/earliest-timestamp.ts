import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntervalEnumSchema } from '../components'

export const earliestTimestampHandler = new Hono().get(
  '/earliest_timestamp',
  sValidator(
    'query',
    type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'exchange?': 'string',
      'mic_code?': 'string',
      'timezone?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
