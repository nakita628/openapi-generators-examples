import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    CompanyName: Schema.optionalKey(Schema.String),
                    ContractId: Schema.optionalKey(Schema.Number),
                    Currency: Schema.optionalKey(Schema.String),
                    Exchange: Schema.optionalKey(Schema.String),
                    SecurityType: Schema.optionalKey(Schema.String),
                    Ticker: Schema.optionalKey(Schema.String),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        conid: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The internal IB identifier for the trading product specified as an integer.',
          }),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({ description: 'The currency in which the given pair trades.' }),
        ),
        exchange: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The exchange on which the trading product is listed (required for type=STK).',
          }),
        ),
        symbol: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The symbol that identifies the trading product.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The instrument type of the contract (CASH).' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
