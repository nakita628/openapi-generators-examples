import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const Error400Schema = v.pipe(
  v.partial(
    v.object({
      errors: v.array(
        v.pipe(
          v.partial(
            v.object({
              code: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
                ),
              ),
              detail: v.pipe(
                v.string(),
                v.description(
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
                ),
              ),
              source: v.partial(
                v.object({
                  example: v.pipe(
                    v.string(),
                    v.description('A sample input to guide the user when resolving this issue'),
                  ),
                  parameter: v.pipe(
                    v.string(),
                    v.description(
                      'The key of the URI path or query parameter that caused the error',
                    ),
                  ),
                  pointer: v.pipe(
                    v.string(),
                    v.description(
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                    ),
                  ),
                }),
              ),
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
                ),
              ),
              title: v.pipe(
                v.string(),
                v.description(
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
                ),
              ),
            }),
          ),
          v.description('The Error Definition'),
        ),
      ),
    }),
  ),
  v.description('A set of errors'),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error500Schema = v.pipe(
  v.partial(
    v.object({
      errors: v.array(
        v.pipe(
          v.partial(
            v.object({
              code: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
                ),
              ),
              detail: v.pipe(
                v.string(),
                v.description(
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
                ),
              ),
              source: v.partial(
                v.object({
                  example: v.pipe(
                    v.string(),
                    v.description('A sample input to guide the user when resolving this issue'),
                  ),
                  parameter: v.pipe(
                    v.string(),
                    v.description(
                      'The key of the URI path or query parameter that caused the error',
                    ),
                  ),
                  pointer: v.pipe(
                    v.string(),
                    v.description(
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                    ),
                  ),
                }),
              ),
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
                ),
              ),
              title: v.pipe(
                v.string(),
                v.description(
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
                ),
              ),
            }),
          ),
          v.description('The Error Definition'),
        ),
      ),
    }),
  ),
  v.description('A set of errors'),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const WarningSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
      ),
    ),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
        ),
      ),
    ),
    source: v.optional(
      v.pipe(
        v.partial(
          v.object({
            example: v.pipe(
              v.string(),
              v.description('A sample input to guide the user when resolving this issu'),
            ),
            parameter: v.pipe(
              v.string(),
              v.description('The key of the URI path or query parameter that caused the error'),
            ),
            pointer: v.pipe(
              v.string(),
              v.description(
                'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
              ),
            ),
          }),
        ),
        v.description('The Warning Source Definition'),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      ),
    ),
  }),
  v.description('The Warning Definition'),
)

export type Warning = v.InferOutput<typeof WarningSchema>

export const ItineraryPriceMetricSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'currency of the prices.\n\nCurrency is specified in the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format, e.g. EUR for Euro',
        ),
      ),
      departureDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the traveler will depart from the origin to go to the destination. \n\nDates are specified in the[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format.',
        ),
      ),
      destination: v.pipe(
        v.partial(
          v.object({
            iataCode: v.pipe(
              v.string(),
              v.description('IATA location code'),
              v.metadata({ examples: ['PAR'] }),
            ),
          }),
        ),
        v.description('Description of a particular point or place in physical space'),
      ),
      oneWay: v.pipe(
        v.boolean(),
        v.description('true for a one way trip,\nfalse for a round trip'),
      ),
      origin: v.pipe(
        v.partial(
          v.object({
            iataCode: v.pipe(
              v.string(),
              v.description('IATA location code'),
              v.metadata({ examples: ['PAR'] }),
            ),
          }),
        ),
        v.description('Description of a particular point or place in physical space'),
      ),
      priceMetrics: v.array(
        v.partial(
          v.object({
            amount: v.pipe(
              v.string(),
              v.description(
                'Defines the monetary value with decimal position. It can be in cash or miles.',
              ),
            ),
            quartileRanking: v.picklist(['MINIMUM', 'FIRST', 'MEDIUM', 'THIRD', 'MAXIMUM']),
          }),
        ),
      ),
      transportType: v.pipe(v.literal('FLIGHT'), v.description('transportation type')),
      type: v.pipe(v.string(), v.description('ressource type - always price-metrics')),
    }),
  ),
  v.description('price metric'),
)

export type ItineraryPriceMetric = v.InferOutput<typeof ItineraryPriceMetricSchema>

export const getAnalyticsItineraryPriceMetricsHandler = defineHandler({
  query: v.object({
    originIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
    destinationIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
    departureDate: v.string(),
    currencyCode: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)), 'EUR'),
    oneWay: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(ItineraryPriceMetricSchema),
      meta: v.pipe(
        v.partial(
          v.object({
            href: v.pipe(v.pipe(v.string(), v.url()), v.description('URL value')),
            methods: v.pipe(
              v.array(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])),
              v.description('HTTP methods supported by the sibling URI'),
            ),
          }),
        ),
        v.description('Links related to the returned objects(s)'),
      ),
      warnings: v.array(WarningSchema),
    }),
  ),
})
