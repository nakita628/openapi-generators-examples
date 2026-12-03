import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  describeRoute({
    description:
      'Use a currency symbol (EUR, GBP, CNY, JPY, AUD, etc.) to obtain a live currency foreign exchange rate for one US Dollar. See the API home page for list of all supported currencies.',
    operationId: 'getcurrencyrate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  Code: Schema.optionalKey(Schema.String),
                  Country: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  Name: Schema.optionalKey(Schema.String),
                  Rate: Schema.optionalKey(Schema.String),
                  Symbol: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Currency rate data to one US Dollar',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'currency symbol not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a foreign currency rate for one US Dollar',
    tags: ['Currency Rates'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, symbol: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
