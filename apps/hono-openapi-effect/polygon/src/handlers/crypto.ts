import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  next_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'If present, this value can be used to fetch the next page.',
                    }),
                  ),
                  request_id: Schema.String.annotate({
                    description: 'A request id assigned by the server.',
                  }),
                  results: Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({
                        description:
                          'Numeric identifier for the cryptocurrency exchange or trading platform.',
                      }),
                      name: Schema.String.annotate({
                        description:
                          'Full official name of the cryptocurrency exchange or digital asset trading platform.',
                      }),
                      type: Schema.String.annotate({
                        description:
                          "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
                      }),
                      url: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Official website URL of the cryptocurrency exchange.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'The results for this request.' }),
                  status: Schema.Literal('OK').annotate({
                    description: "The status of this request's response.",
                  }),
                }),
              ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'A message describing the source of the error.',
                  }),
                  request_id: Schema.String.annotate({
                    description: 'A request id assigned by the server.',
                  }),
                  status: Schema.Literal('ERROR').annotate({
                    description: "The status of this request's response.",
                  }),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
