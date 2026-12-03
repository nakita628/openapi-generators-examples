import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const marketdataHandler = new Hono()
  .get(
    '/marketdata/exchange_components',
    describeRoute({
      description:
        "This endpoint provides a bit mapping for the bid/ask/last 'market' values in the snapshot response. ",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'Complete?': 'boolean',
                    'ConId?': 'number',
                    'mapping?': type(
                      type({ 'bit?': 'number', 'code?': 'string', 'exchange?': 'string' }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
          },
          description: 'Exchange Components',
        },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Exchange Components',
      tags: ['Market Data'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketdata/snapshot',
    describeRoute({
      description:
        "This endpoint allows the consumer to request a market data snapshot for one or more trading products. \nConsumers need to provide unique identifiers (conids) for the products in the IB product database (retrievable using the /secdef endpoint). The 'market' values are integers whose bits indicate the exchange(s) making up the quote. \n\nThe mapping of bit to exchange is obtained from the marketdata/exchange_component endpoint. For example, if a bid has a 'market' value of 5 and the exchange_component result has the map \n0 => NYSE, 1 => ISLAND, 2 => ARCA then the exchanges contributing to the bid size are NYSE and ARCA. \n\nSimilarly, if market=2, then only ISLAND is contributing.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'Bid?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
                    'Closing?': type({ 'price?': 'number' }),
                    'Complete?': 'boolean',
                    'Conid?': 'string',
                    'Offer?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
                    'Temporality?': type('0 | 1').describe(
                      '0 = Real time data\n1 = Delayed data\n',
                    ),
                    'Trade?': type({
                      'market?': 'number',
                      'price?': 'number',
                      'size?': 'number',
                      'time?': 'number',
                    }),
                  }),
                ).array(),
              ),
            },
          },
          description: 'Financial Instrument Definition',
        },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Market Data Snapshot',
      tags: ['Market Data'],
    }),
    validator(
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
