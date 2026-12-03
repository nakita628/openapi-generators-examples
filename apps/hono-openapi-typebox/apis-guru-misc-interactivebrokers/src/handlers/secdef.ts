import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    CompanyName: Type.Optional(Type.String()),
                    ContractId: Type.Optional(Type.Number()),
                    Currency: Type.Optional(Type.String()),
                    Exchange: Type.Optional(Type.String()),
                    SecurityType: Type.Optional(Type.String()),
                    Ticker: Type.Optional(Type.String()),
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
    toStandardSchemaV1(
      Type.Object({
        conid: Type.Optional(
          Type.Number({
            description:
              'The internal IB identifier for the trading product specified as an integer.',
          }),
        ),
        currency: Type.Optional(
          Type.String({ description: 'The currency in which the given pair trades.' }),
        ),
        exchange: Type.Optional(
          Type.String({
            description:
              'The exchange on which the trading product is listed (required for type=STK).',
          }),
        ),
        symbol: Type.Optional(
          Type.String({ description: 'The symbol that identifies the trading product.' }),
        ),
        type: Type.Optional(
          Type.String({ description: 'The instrument type of the contract (CASH).' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
