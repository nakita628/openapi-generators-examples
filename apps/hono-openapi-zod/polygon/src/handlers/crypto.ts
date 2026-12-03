import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                next_url: z
                  .string()
                  .meta({
                    description: 'If present, this value can be used to fetch the next page.',
                  })
                  .exactOptional(),
                request_id: z
                  .string()
                  .meta({ description: 'A request id assigned by the server.' }),
                results: z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Numeric identifier for the cryptocurrency exchange or trading platform.',
                        }),
                      name: z
                        .string()
                        .meta({
                          description:
                            'Full official name of the cryptocurrency exchange or digital asset trading platform.',
                        }),
                      type: z
                        .string()
                        .meta({
                          description:
                            "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
                        }),
                      url: z
                        .string()
                        .meta({
                          description: 'Official website URL of the cryptocurrency exchange.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'The results for this request.' }),
                status: z
                  .literal('OK')
                  .meta({ description: "The status of this request's response." }),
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
              z.object({
                error: z
                  .string()
                  .meta({ description: 'A message describing the source of the error.' }),
                request_id: z
                  .string()
                  .meta({ description: 'A request id assigned by the server.' }),
                status: z
                  .literal('ERROR')
                  .meta({ description: "The status of this request's response." }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
