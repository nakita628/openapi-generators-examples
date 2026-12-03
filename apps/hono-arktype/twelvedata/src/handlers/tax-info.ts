import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const taxInfoHandler = new Hono().get(
  '/tax_info',
  sValidator(
    'query',
    type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
