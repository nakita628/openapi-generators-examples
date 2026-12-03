import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cryptoHandler = new Hono().get(
  '/crypto/v1/exchanges',
  describeRoute({
    description:
      'Global cryptocurrency exchanges and digital asset trading platforms, including major centralized exchanges (Coinbase, Binance, Bitfinex, etc.) that facilitate trading of cryptocurrencies and digital tokens worldwide.',
    operationId: 'get_crypto_v1_exchanges',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              count: 2,
              request_id: 1,
              results: [
                { id: '1', name: 'Coinbase', type: 'exchange', url: 'https://www.coinbase.com' },
                { id: '10', name: 'Binance', type: 'exchange', url: 'https://www.binance.us/' },
              ],
              status: 'OK',
            },
            schema: resolver(
              type({
                'next_url?': type('string').describe(
                  'If present, this value can be used to fetch the next page.',
                ),
                request_id: type('string').describe('A request id assigned by the server.'),
                results: type(
                  type({
                    id: type('string').describe(
                      'Numeric identifier for the cryptocurrency exchange or trading platform.',
                    ),
                    name: type('string').describe(
                      'Full official name of the cryptocurrency exchange or digital asset trading platform.',
                    ),
                    type: type('string').describe(
                      "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
                    ),
                    'url?': type('string').describe(
                      'Official website URL of the cryptocurrency exchange.',
                    ),
                  }),
                )
                  .array()
                  .describe('The results for this request.'),
                status: type("'OK'").describe("The status of this request's response."),
              }),
            ),
          },
          'application/vnd.apache.arrow.file': {
            schema: {
              description:
                "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
            },
          },
        },
        description: 'A list of results.',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                error: type('string').describe('A message describing the source of the error.'),
                request_id: type('string').describe('A request id assigned by the server.'),
                status: type("'ERROR'").describe("The status of this request's response."),
              }),
            ),
          },
        },
        description: 'An error message.',
      },
    },
    tags: ['global_crypto'],
  }),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
