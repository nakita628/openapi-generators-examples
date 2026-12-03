import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const marketdataHandler = new Hono()
  .get('/marketdata/exchange_components', (c) => { throw new Error('Not implemented') })
  .get(
    '/marketdata/snapshot',
    sValidator(
      'json',
      type(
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
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
