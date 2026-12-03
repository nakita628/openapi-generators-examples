import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const secdefHandler = new Hono().get(
  '/secdef',
  describeRoute({
    description:
      'Fields that compose security definition. Allowed combinations,\n(1) type and symbol and currency, or\n(2) type, symbol, exchange, and currency, or\n(3) conid\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.array(
                v.partial(
                  v.object({
                    CompanyName: v.string(),
                    ContractId: v.number(),
                    Currency: v.string(),
                    Exchange: v.string(),
                    SecurityType: v.string(),
                    Ticker: v.string(),
                  }),
                ),
              ),
            ),
          },
        },
        description: 'Financial Instrument Definition',
      },
      '202': { description: 'Unsuccessfull response' },
      '204': { description: 'Unsuccessfull response' },
      '400': { description: 'Unsuccessfull response' },
      '401': { description: 'Unsuccessfull response' },
      '403': { description: 'Unsuccessfull response' },
      '408': { description: 'Unsuccessfull response' },
    },
    summary: 'Get security definition',
    tags: ['Financial Instrument Definitions'],
  }),
  validator(
    'json',
    v.partial(
      v.object({
        conid: v.pipe(
          v.number(),
          v.description(
            'The internal IB identifier for the trading product specified as an integer.',
          ),
        ),
        currency: v.pipe(v.string(), v.description('The currency in which the given pair trades.')),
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
  (c) => { throw new Error('Not implemented') },
)
