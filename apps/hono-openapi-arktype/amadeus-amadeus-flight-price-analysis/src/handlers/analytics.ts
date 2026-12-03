import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type(ItineraryPriceMetricSchema).array(),
                'meta?': type({
                  'href?': type('string.url').describe('URL value'),
                  'methods?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS'")
                    .array()
                    .describe('HTTP methods supported by the sibling URI'),
                }).describe('Links related to the returned objects(s)'),
                'warnings?': type(WarningSchema).array(),
              }),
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
            schema: resolver(Error400Schema),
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
            schema: resolver(Error500Schema),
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
    type({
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
