import { Type, type Static } from 'typebox'

export const Error400Schema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object(
          {
            code: Type.Optional(
              Type.Integer({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: Type.Optional(
              Type.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: Type.Optional(
              Type.Object({
                example: Type.Optional(
                  Type.String({
                    description: 'A sample input to guide the user when resolving this issue',
                  }),
                ),
                parameter: Type.Optional(
                  Type.String({
                    description: 'The key of the URI path or query parameter that caused the error',
                  }),
                ),
                pointer: Type.Optional(
                  Type.String({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  }),
                ),
              }),
            ),
            status: Type.Optional(
              Type.Integer({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: Type.Optional(
              Type.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { ref: 'Error_400', description: 'A set of errors' },
)

export type Error400 = Static<typeof Error400Schema>

export const Error500Schema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object(
          {
            code: Type.Optional(
              Type.Integer({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: Type.Optional(
              Type.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: Type.Optional(
              Type.Object({
                example: Type.Optional(
                  Type.String({
                    description: 'A sample input to guide the user when resolving this issue',
                  }),
                ),
                parameter: Type.Optional(
                  Type.String({
                    description: 'The key of the URI path or query parameter that caused the error',
                  }),
                ),
                pointer: Type.Optional(
                  Type.String({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  }),
                ),
              }),
            ),
            status: Type.Optional(
              Type.Integer({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: Type.Optional(
              Type.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { ref: 'Error_500', description: 'A set of errors' },
)

export type Error500 = Static<typeof Error500Schema>

export const WarningSchema = Type.Object(
  {
    code: Type.Integer({
      description:
        'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
    }),
    detail: Type.Optional(
      Type.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: Type.Optional(
      Type.Object(
        {
          example: Type.Optional(
            Type.String({
              description: 'A sample input to guide the user when resolving this issu',
            }),
          ),
          parameter: Type.Optional(
            Type.String({
              description: 'The key of the URI path or query parameter that caused the error',
            }),
          ),
          pointer: Type.Optional(
            Type.String({
              description:
                'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
            }),
          ),
        },
        { description: 'The Warning Source Definition' },
      ),
    ),
    title: Type.String({
      description:
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
    }),
  },
  { ref: 'Warning', description: 'The Warning Definition' },
)

export type Warning = Static<typeof WarningSchema>

export const ItineraryPriceMetricSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({
        description:
          'currency of the prices.\n\nCurrency is specified in the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format, e.g. EUR for Euro',
      }),
    ),
    departureDate: Type.Optional(
      Type.String({
        description:
          'The date on which the traveler will depart from the origin to go to the destination. \n\nDates are specified in the[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format.',
      }),
    ),
    destination: Type.Optional(
      Type.Object(
        {
          iataCode: Type.Optional(
            Type.String({ description: 'IATA location code', examples: ['PAR'] }),
          ),
        },
        { description: 'Description of a particular point or place in physical space' },
      ),
    ),
    oneWay: Type.Optional(
      Type.Boolean({ description: 'true for a one way trip,\nfalse for a round trip' }),
    ),
    origin: Type.Optional(
      Type.Object(
        {
          iataCode: Type.Optional(
            Type.String({ description: 'IATA location code', examples: ['PAR'] }),
          ),
        },
        { description: 'Description of a particular point or place in physical space' },
      ),
    ),
    priceMetrics: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(
            Type.String({
              description:
                'Defines the monetary value with decimal position. It can be in cash or miles.',
            }),
          ),
          quartileRanking: Type.Optional(
            Type.Union([
              Type.Literal('MINIMUM'),
              Type.Literal('FIRST'),
              Type.Literal('MEDIUM'),
              Type.Literal('THIRD'),
              Type.Literal('MAXIMUM'),
            ]),
          ),
        }),
      ),
    ),
    transportType: Type.Optional(Type.Literal('FLIGHT', { description: 'transportation type' })),
    type: Type.Optional(Type.String({ description: 'ressource type - always price-metrics' })),
  },
  { ref: 'itinerary-price-metric', description: 'price metric' },
)

export type ItineraryPriceMetric = Static<typeof ItineraryPriceMetricSchema>
