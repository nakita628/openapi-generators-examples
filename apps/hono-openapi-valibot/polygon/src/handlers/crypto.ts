import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                next_url: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('If present, this value can be used to fetch the next page.'),
                  ),
                ),
                request_id: v.pipe(
                  v.string(),
                  v.description('A request id assigned by the server.'),
                ),
                results: v.pipe(
                  v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Numeric identifier for the cryptocurrency exchange or trading platform.',
                        ),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description(
                          'Full official name of the cryptocurrency exchange or digital asset trading platform.',
                        ),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
                        ),
                      ),
                      url: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Official website URL of the cryptocurrency exchange.'),
                        ),
                      ),
                    }),
                  ),
                  v.description('The results for this request.'),
                ),
                status: v.pipe(
                  v.literal('OK'),
                  v.description("The status of this request's response."),
                ),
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
              v.object({
                error: v.pipe(
                  v.string(),
                  v.description('A message describing the source of the error.'),
                ),
                request_id: v.pipe(
                  v.string(),
                  v.description('A request id assigned by the server.'),
                ),
                status: v.pipe(
                  v.literal('ERROR'),
                  v.description("The status of this request's response."),
                ),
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
    v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
