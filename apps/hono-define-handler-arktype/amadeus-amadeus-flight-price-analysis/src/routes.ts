import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const Error400Schema = type({
  'errors?': type(
    type({
      'code?': type('number.integer').describe(
        'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
      ),
      'detail?': type('string').describe(
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      ),
      'source?': type({
        'example?': type('string').describe(
          'A sample input to guide the user when resolving this issue',
        ),
        'parameter?': type('string').describe(
          'The key of the URI path or query parameter that caused the error',
        ),
        'pointer?': type('string').describe(
          'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
        ),
      }),
      'status?': type('number.integer').describe(
        'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
      ),
      'title?': type('string').describe(
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      ),
    }).describe('The Error Definition'),
  ).array(),
}).describe('A set of errors')

export type Error400 = typeof Error400Schema.infer

export const Error500Schema = type({
  'errors?': type(
    type({
      'code?': type('number.integer').describe(
        'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
      ),
      'detail?': type('string').describe(
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      ),
      'source?': type({
        'example?': type('string').describe(
          'A sample input to guide the user when resolving this issue',
        ),
        'parameter?': type('string').describe(
          'The key of the URI path or query parameter that caused the error',
        ),
        'pointer?': type('string').describe(
          'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
        ),
      }),
      'status?': type('number.integer').describe(
        'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
      ),
      'title?': type('string').describe(
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      ),
    }).describe('The Error Definition'),
  ).array(),
}).describe('A set of errors')

export type Error500 = typeof Error500Schema.infer

export const WarningSchema = type({
  code: type('number.integer').describe(
    'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
  ),
  'detail?': type('string').describe(
    'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
  ),
  'source?': type({
    'example?': type('string').describe(
      'A sample input to guide the user when resolving this issu',
    ),
    'parameter?': type('string').describe(
      'The key of the URI path or query parameter that caused the error',
    ),
    'pointer?': type('string').describe(
      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
    ),
  }).describe('The Warning Source Definition'),
  title: type('string').describe(
    'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
  ),
}).describe('The Warning Definition')

export type Warning = typeof WarningSchema.infer

export const ItineraryPriceMetricSchema = type({
  'currencyCode?': type('string').describe(
    'currency of the prices.\n\nCurrency is specified in the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format, e.g. EUR for Euro',
  ),
  'departureDate?': type('string').describe(
    'The date on which the traveler will depart from the origin to go to the destination. \n\nDates are specified in the[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format.',
  ),
  'destination?': type({ 'iataCode?': type('string').describe('IATA location code') }).describe(
    'Description of a particular point or place in physical space',
  ),
  'oneWay?': type('boolean').describe('true for a one way trip,\nfalse for a round trip'),
  'origin?': type({ 'iataCode?': type('string').describe('IATA location code') }).describe(
    'Description of a particular point or place in physical space',
  ),
  'priceMetrics?': type(
    type({
      'amount?': type('string').describe(
        'Defines the monetary value with decimal position. It can be in cash or miles.',
      ),
      'quartileRanking?': "'MINIMUM' | 'FIRST' | 'MEDIUM' | 'THIRD' | 'MAXIMUM'",
    }),
  ).array(),
  'transportType?': type("'FLIGHT'").describe('transportation type'),
  'type?': type('string').describe('ressource type - always price-metrics'),
}).describe('price metric')

export type ItineraryPriceMetric = typeof ItineraryPriceMetricSchema.infer

export const getAnalyticsItineraryPriceMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      originIataCode: type('string')
        .and(/[a-zA-Z]{3}/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      destinationIataCode: type('string')
        .and(/[a-zA-Z]{3}/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      departureDate: 'string',
      'currencyCode?': type('string')
        .and(/[a-zA-Z]{3}/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      'oneWay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ItineraryPriceMetricSchema).array(),
      'meta?': type({
        'href?': type('string.url').describe('URL value'),
        'methods?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS'")
          .array()
          .describe('HTTP methods supported by the sibling URI'),
      }).describe('Links related to the returned objects(s)'),
      'warnings?': type(WarningSchema).array(),
    })['~standard'],
  },
})
