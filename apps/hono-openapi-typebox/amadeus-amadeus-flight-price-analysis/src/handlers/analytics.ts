import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  Error400Schema,
  Error500Schema,
  WarningSchema,
  ItineraryPriceMetricSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(ItineraryPriceMetricSchema)),
                  meta: Type.Optional(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ description: 'URL value' })),
                        methods: Type.Optional(
                          Type.Array(
                            Type.Union([
                              Type.Literal('GET'),
                              Type.Literal('POST'),
                              Type.Literal('PUT'),
                              Type.Literal('PATCH'),
                              Type.Literal('DELETE'),
                              Type.Literal('OPTIONS'),
                            ]),
                            { description: 'HTTP methods supported by the sibling URI' },
                          ),
                        ),
                      },
                      { description: 'Links related to the returned objects(s)' },
                    ),
                  ),
                  warnings: Type.Optional(Type.Array(WarningSchema)),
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
            schema: resolver(toStandardSchemaV1(Error400Schema)),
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
            schema: resolver(toStandardSchemaV1(Error500Schema)),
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
    toStandardSchemaV1(
      Type.Object({
        originIataCode: Type.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3 }),
        destinationIataCode: Type.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3 }),
        departureDate: Type.String(),
        currencyCode: Type.Optional(
          Type.String({ pattern: '[a-zA-Z]{3}', minLength: 3, maxLength: 3, default: 'EUR' }),
        ),
        oneWay: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
