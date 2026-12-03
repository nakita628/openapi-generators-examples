import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const secdefHandler = new Hono().get(
  '/secdef',
  sValidator(
    'json',
    type({
      'conid?': type('number').describe(
        'The internal IB identifier for the trading product specified as an integer.',
      ),
      'currency?': type('string').describe('The currency in which the given pair trades.'),
      'exchange?': type('string').describe(
        'The exchange on which the trading product is listed (required for type=STK).',
      ),
      'symbol?': type('string').describe('The symbol that identifies the trading product.'),
      'type?': type('string').describe('The instrument type of the contract (CASH).'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
