import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type({
                  'CompanyName?': 'string',
                  'ContractId?': 'number',
                  'Currency?': 'string',
                  'Exchange?': 'string',
                  'SecurityType?': 'string',
                  'Ticker?': 'string',
                }),
              ).array(),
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
