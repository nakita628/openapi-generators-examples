import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getLatestBaseCurrencyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ base_currency: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      base: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The currency code you supplied as base in your request',
          jsonSchemaExamples: ['USD'],
        }),
      ),
      date: Schema.optionalKey(
        Schema.String.annotate({ description: 'The date these exchange rates are for' }),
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
})
