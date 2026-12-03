import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  base: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The currency code you supplied as base in your request',
                      jsonSchemaExamples: ['USD'],
                    }),
                  ),
                  date: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The date these exchange rates are for',
                    }),
                  ),
                  rates: Schema.optionalKey(
                    Schema.Record(Schema.String, Schema.Number).annotate({
                      description: 'Each supported currency code in terms of the base currency',
                    }),
                  ),
                  time_last_updated: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The epoch time this set of exchange rates was generated',
                      jsonSchemaExamples: [1556293443],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Successful response',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error_type: Schema.optionalKey(Schema.String),
                  result: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Currency code not supported',
      },
    },
    summary: 'Returns latest exchange rates in parameter-supplied base currency.',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ base_currency: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
