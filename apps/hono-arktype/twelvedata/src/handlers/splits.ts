import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RangeSplitsEnumSchema } from '../components'

export const splitsHandler = new Hono().get(
  '/splits',
  sValidator(
    'query',
    type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'range?': RangeSplitsEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
