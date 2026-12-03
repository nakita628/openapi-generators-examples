import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const Error400Schema = z
  .object({
    errors: z
      .array(
        z
          .object({
            code: z
              .int()
              .meta({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              })
              .exactOptional(),
            detail: z
              .string()
              .meta({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              })
              .exactOptional(),
            source: z
              .object({
                example: z
                  .string()
                  .meta({
                    description: 'A sample input to guide the user when resolving this issue',
                  })
                  .exactOptional(),
                parameter: z
                  .string()
                  .meta({
                    description: 'The key of the URI path or query parameter that caused the error',
                  })
                  .exactOptional(),
                pointer: z
                  .string()
                  .meta({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .int()
              .meta({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Error Definition' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of errors' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error500Schema = z
  .object({
    errors: z
      .array(
        z
          .object({
            code: z
              .int()
              .meta({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              })
              .exactOptional(),
            detail: z
              .string()
              .meta({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              })
              .exactOptional(),
            source: z
              .object({
                example: z
                  .string()
                  .meta({
                    description: 'A sample input to guide the user when resolving this issue',
                  })
                  .exactOptional(),
                parameter: z
                  .string()
                  .meta({
                    description: 'The key of the URI path or query parameter that caused the error',
                  })
                  .exactOptional(),
                pointer: z
                  .string()
                  .meta({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .int()
              .meta({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Error Definition' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of errors' })

export type Error500 = z.infer<typeof Error500Schema>

export const WarningSchema = z
  .object({
    code: z
      .int()
      .meta({
        description:
          'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
      }),
    detail: z
      .string()
      .meta({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      })
      .exactOptional(),
    source: z
      .object({
        example: z
          .string()
          .meta({ description: 'A sample input to guide the user when resolving this issu' })
          .exactOptional(),
        parameter: z
          .string()
          .meta({ description: 'The key of the URI path or query parameter that caused the error' })
          .exactOptional(),
        pointer: z
          .string()
          .meta({
            description:
              'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
          })
          .exactOptional(),
      })
      .meta({ description: 'The Warning Source Definition' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      }),
  })
  .meta({ description: 'The Warning Definition' })

export type Warning = z.infer<typeof WarningSchema>

export const ItineraryPriceMetricSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description:
          'currency of the prices.\n\nCurrency is specified in the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format, e.g. EUR for Euro',
      })
      .exactOptional(),
    departureDate: z
      .string()
      .meta({
        description:
          'The date on which the traveler will depart from the origin to go to the destination. \n\nDates are specified in the[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format.',
      })
      .exactOptional(),
    destination: z
      .object({
        iataCode: z
          .string()
          .meta({ description: 'IATA location code', examples: ['PAR'] })
          .exactOptional(),
      })
      .meta({ description: 'Description of a particular point or place in physical space' })
      .exactOptional(),
    oneWay: z
      .boolean()
      .meta({ description: 'true for a one way trip,\nfalse for a round trip' })
      .exactOptional(),
    origin: z
      .object({
        iataCode: z
          .string()
          .meta({ description: 'IATA location code', examples: ['PAR'] })
          .exactOptional(),
      })
      .meta({ description: 'Description of a particular point or place in physical space' })
      .exactOptional(),
    priceMetrics: z
      .array(
        z.object({
          amount: z
            .string()
            .meta({
              description:
                'Defines the monetary value with decimal position. It can be in cash or miles.',
            })
            .exactOptional(),
          quartileRanking: z
            .enum(['MINIMUM', 'FIRST', 'MEDIUM', 'THIRD', 'MAXIMUM'])
            .exactOptional(),
        }),
      )
      .exactOptional(),
    transportType: z.literal('FLIGHT').meta({ description: 'transportation type' }).exactOptional(),
    type: z.string().meta({ description: 'ressource type - always price-metrics' }).exactOptional(),
  })
  .meta({ description: 'price metric' })

export type ItineraryPriceMetric = z.infer<typeof ItineraryPriceMetricSchema>

export const getAnalyticsItineraryPriceMetricsHandler = defineHandler({
  query: z.object({
    originIataCode: z
      .string()
      .regex(/[a-zA-Z]{3}/)
      .length(3),
    destinationIataCode: z
      .string()
      .regex(/[a-zA-Z]{3}/)
      .length(3),
    departureDate: z.string(),
    currencyCode: z
      .string()
      .regex(/[a-zA-Z]{3}/)
      .length(3)
      .default('EUR')
      .exactOptional(),
    oneWay: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    data: z.array(ItineraryPriceMetricSchema).exactOptional(),
    meta: z
      .object({
        href: z.url().meta({ description: 'URL value' }).exactOptional(),
        methods: z
          .array(z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']))
          .meta({ description: 'HTTP methods supported by the sibling URI' })
          .exactOptional(),
      })
      .meta({ description: 'Links related to the returned objects(s)' })
      .exactOptional(),
    warnings: z.array(WarningSchema).exactOptional(),
  }),
})
