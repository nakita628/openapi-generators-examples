import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  Error400Schema,
  Error500Schema,
  WarningSchema,
  ItineraryPriceMetricSchema,
} from '../components'

export const analyticsHandler = new Hono().get(
  '/analytics/itinerary-price-metrics',
  describeRoute({
    description: '',
    operationId: 'get-itinerary-price-metrics',
    responses: {
      '200': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'Successful reply': {
                value: {
                  data: [
                    {
                      currencyCode: 'EUR',
                      departureDate: '2021-03-21',
                      destination: { iataCode: 'CDG' },
                      oneWay: false,
                      origin: { iataCode: 'MAD' },
                      priceMetrics: [
                        { amount: '43.27', quartileRanking: 'MINIMUM' },
                        { amount: '228.65', quartileRanking: 'FIRST' },
                        { amount: '231.03', quartileRanking: 'MEDIUM' },
                        { amount: '234.48', quartileRanking: 'THIRD' },
                        { amount: '442.62', quartileRanking: 'MAXIMUM' },
                      ],
                      transportType: 'FLIGHT',
                      type: 'itinerary-price-metric',
                    },
                  ],
                  meta: {
                    count: 1,
                    links: {
                      self: 'https://test.api.amadeus.com/v1/analytics/itinerary-price-metrics?originIataCode=MAD&destinationIataCode=CDG&departureDate=2021-03-21&currencyCode=EUR&oneWay=false',
                    },
                  },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(ItineraryPriceMetricSchema)),
                  meta: Schema.optionalKey(
                    Schema.Struct({
                      href: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'URL value' }),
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
            ),
          },
        },
        description: 'Successful reply',
      },
      '400': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'example-400': {
                value: {
                  errors: [
                    {
                      code: 32171,
                      detail: 'Missing mandatory query parameter',
                      status: 400,
                      title: 'MANDATORY DATA MISSING',
                    },
                  ],
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(Error400Schema)),
          },
        },
        description:
          'code    | title                                 \n------- | ------------------------------------- \n477     | INVALID FORMAT\n572     | INVALID OPTION                            \n32171   | MANDATORY DATA MISSING ',
      },
      '500': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'example-500': {
                value: { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(Error500Schema)),
          },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'GET itinerary price metric',
    tags: ['price-metrics'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
