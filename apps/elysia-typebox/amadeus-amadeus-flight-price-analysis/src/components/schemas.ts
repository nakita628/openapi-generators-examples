import { t } from 'elysia'

export const Error400Schema = t.Object(
  {
    errors: t.Optional(
      t.Array(
        t.Object(
          {
            code: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: t.Optional(
              t.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: t.Optional(
              t.Object(
                {
                  example: t.Optional(
                    t.String({
                      description: 'A sample input to guide the user when resolving this issue',
                    }),
                  ),
                  parameter: t.Optional(
                    t.String({
                      description:
                        'The key of the URI path or query parameter that caused the error',
                    }),
                  ),
                  pointer: t.Optional(
                    t.String({
                      description:
                        'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                    }),
                  ),
                },
                { title: 'Error_Source' },
              ),
            ),
            status: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: t.Optional(
              t.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { title: 'Error', description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { title: 'Error 400', description: 'A set of errors' },
)

export const Error500Schema = t.Object(
  {
    errors: t.Optional(
      t.Array(
        t.Object(
          {
            code: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: t.Optional(
              t.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: t.Optional(
              t.Object(
                {
                  example: t.Optional(
                    t.String({
                      description: 'A sample input to guide the user when resolving this issue',
                    }),
                  ),
                  parameter: t.Optional(
                    t.String({
                      description:
                        'The key of the URI path or query parameter that caused the error',
                    }),
                  ),
                  pointer: t.Optional(
                    t.String({
                      description:
                        'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                    }),
                  ),
                },
                { title: 'Error_Source' },
              ),
            ),
            status: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: t.Optional(
              t.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { title: 'Error', description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { title: 'Error 500', description: 'A set of errors' },
)

export const WarningSchema = t.Object(
  {
    code: t.Integer({
      maximum: 9007199254740991,
      description:
        'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
    }),
    detail: t.Optional(
      t.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: t.Optional(
      t.Object(
        {
          example: t.Optional(
            t.String({ description: 'A sample input to guide the user when resolving this issu' }),
          ),
          parameter: t.Optional(
            t.String({
              description: 'The key of the URI path or query parameter that caused the error',
            }),
          ),
          pointer: t.Optional(
            t.String({
              description:
                'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
            }),
          ),
        },
        { title: 'Warning_Source', description: 'The Warning Source Definition' },
      ),
    ),
    title: t.String({
      description:
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
    }),
  },
  { title: 'Warning', description: 'The Warning Definition' },
)

export const ItineraryPriceMetricSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({
        description:
          'currency of the prices.\n\nCurrency is specified in the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format, e.g. EUR for Euro',
      }),
    ),
    departureDate: t.Optional(
      t.String({
        description:
          'The date on which the traveler will depart from the origin to go to the destination. \n\nDates are specified in the[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format.',
      }),
    ),
    destination: t.Optional(
      t.Object(
        { iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })) },
        {
          title: 'Location',
          description: 'Description of a particular point or place in physical space',
        },
      ),
    ),
    oneWay: t.Optional(
      t.Boolean({ description: 'true for a one way trip,\nfalse for a round trip' }),
    ),
    origin: t.Optional(
      t.Object(
        { iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })) },
        {
          title: 'Location',
          description: 'Description of a particular point or place in physical space',
        },
      ),
    ),
    priceMetrics: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(
            t.String({
              description:
                'Defines the monetary value with decimal position. It can be in cash or miles.',
            }),
          ),
          quartileRanking: t.Optional(
            t.UnionEnum(['MINIMUM', 'FIRST', 'MEDIUM', 'THIRD', 'MAXIMUM'], { default: undefined }),
          ),
        }),
      ),
    ),
    transportType: t.Optional(t.Literal('FLIGHT', { description: 'transportation type' })),
    type: t.Optional(t.String({ description: 'ressource type - always price-metrics' })),
  },
  { title: 'ItineraryPriceMetric', description: 'price metric' },
)
