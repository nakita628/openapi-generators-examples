import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const institutionalHoldersHandler = new Hono().get(
  '/institutional_holders',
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
