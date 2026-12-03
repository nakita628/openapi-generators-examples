import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const directHoldersHandler = new Hono().get(
  '/direct_holders',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
