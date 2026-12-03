import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  next_url: Type.Optional(
                    Type.String({
                      description: 'If present, this value can be used to fetch the next page.',
                    }),
                  ),
                  request_id: Type.String({ description: 'A request id assigned by the server.' }),
                  results: Type.Array(
                    Type.Object({
                      id: Type.String({
                        description:
                          'Numeric identifier for the cryptocurrency exchange or trading platform.',
                      }),
                      name: Type.String({
                        description:
                          'Full official name of the cryptocurrency exchange or digital asset trading platform.',
                      }),
                      type: Type.String({
                        description:
                          "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
                      }),
                      url: Type.Optional(
                        Type.String({
                          description: 'Official website URL of the cryptocurrency exchange.',
                        }),
                      ),
                    }),
                    { description: 'The results for this request.' },
                  ),
                  status: Type.Literal('OK', {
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({
                    description: 'A message describing the source of the error.',
                  }),
                  request_id: Type.String({ description: 'A request id assigned by the server.' }),
                  status: Type.Literal('ERROR', {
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
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
