import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const marketdataHandler = new Hono()
  .get('/marketdata/exchange_components', (c) => { throw new Error('Not implemented') })
  .get(
    '/marketdata/snapshot',
    sValidator(
      'json',
      v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.number(),
              v.description(
                'The internal IB identifier for the trading product specified as an integer.',
              ),
            ),
            currency: v.pipe(
              v.string(),
              v.description('The currency in which the given pair trades.'),
            ),
            exchange: v.pipe(
              v.string(),
              v.description(
                'The exchange on which the trading product is listed (required for type=STK).',
              ),
            ),
            symbol: v.pipe(
              v.string(),
              v.description('The symbol that identifies the trading product.'),
            ),
            type: v.pipe(v.string(), v.description('The instrument type of the contract (CASH).')),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
