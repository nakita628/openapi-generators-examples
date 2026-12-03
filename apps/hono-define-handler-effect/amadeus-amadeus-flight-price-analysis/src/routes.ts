import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const Error400Schema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
          }),
        ),
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
          }),
        ),
        source: Schema.optionalKey(
          Schema.Struct({
            example: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A sample input to guide the user when resolving this issue',
              }),
            ),
            parameter: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The key of the URI path or query parameter that caused the error',
              }),
            ),
            pointer: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
              }),
            ),
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
          }),
        ),
      }).annotate({ description: 'The Error Definition' }),
    ),
  ),
}).annotate({ description: 'A set of errors' })

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error500Schema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
          }),
        ),
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
          }),
        ),
        source: Schema.optionalKey(
          Schema.Struct({
            example: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A sample input to guide the user when resolving this issue',
              }),
            ),
            parameter: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The key of the URI path or query parameter that caused the error',
              }),
            ),
            pointer: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
              }),
            ),
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
          }),
        ),
      }).annotate({ description: 'The Error Definition' }),
    ),
  ),
}).annotate({ description: 'A set of errors' })

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const WarningSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
  }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({
      example: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A sample input to guide the user when resolving this issu',
        }),
      ),
      parameter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The key of the URI path or query parameter that caused the error',
        }),
      ),
      pointer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
        }),
      ),
    }).annotate({ description: 'The Warning Source Definition' }),
  ),
  title: Schema.String.annotate({
    description:
      'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
  }),
}).annotate({ description: 'The Warning Definition' })

export type Warning = Schema.Schema.Type<typeof WarningSchema>

export const ItineraryPriceMetricSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'currency of the prices.\n\nCurrency is specified in the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format, e.g. EUR for Euro',
    }),
  ),
  departureDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the traveler will depart from the origin to go to the destination. \n\nDates are specified in the[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.Struct({
      iataCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'IATA location code', jsonSchemaExamples: ['PAR'] }),
      ),
    }).annotate({ description: 'Description of a particular point or place in physical space' }),
  ),
  oneWay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true for a one way trip,\nfalse for a round trip' }),
  ),
  origin: Schema.optionalKey(
    Schema.Struct({
      iataCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'IATA location code', jsonSchemaExamples: ['PAR'] }),
      ),
    }).annotate({ description: 'Description of a particular point or place in physical space' }),
  ),
  priceMetrics: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Defines the monetary value with decimal position. It can be in cash or miles.',
          }),
        ),
        quartileRanking: Schema.optionalKey(
          Schema.Literals(['MINIMUM', 'FIRST', 'MEDIUM', 'THIRD', 'MAXIMUM']),
        ),
      }),
    ),
  ),
  transportType: Schema.optionalKey(
    Schema.Literal('FLIGHT').annotate({ description: 'transportation type' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'ressource type - always price-metrics' }),
  ),
}).annotate({ description: 'price metric' })

export type ItineraryPriceMetric = Schema.Schema.Type<typeof ItineraryPriceMetricSchema>

export const getAnalyticsItineraryPriceMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      originIataCode: Schema.String.check(
        Schema.isPattern(/[a-zA-Z]{3}/),
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ),
      destinationIataCode: Schema.String.check(
        Schema.isPattern(/[a-zA-Z]{3}/),
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ),
      departureDate: Schema.String,
      currencyCode: Schema.String.check(
        Schema.isPattern(/[a-zA-Z]{3}/),
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('EUR'))),
      oneWay: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ItineraryPriceMetricSchema)),
      meta: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL value',
            }),
          ),
          methods: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']),
            ).annotate({ description: 'HTTP methods supported by the sibling URI' }),
          ),
        }).annotate({ description: 'Links related to the returned objects(s)' }),
      ),
      warnings: Schema.optionalKey(Schema.Array(WarningSchema)),
    }),
  ),
})
