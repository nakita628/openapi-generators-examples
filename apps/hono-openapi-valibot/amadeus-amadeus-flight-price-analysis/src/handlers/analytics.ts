import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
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
    v.object({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
