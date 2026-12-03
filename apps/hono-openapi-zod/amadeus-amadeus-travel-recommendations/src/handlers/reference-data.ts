import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  Error400Schema,
  Error500Schema,
  MetaSchema,
  RecommendedLocationSchema,
  WarningSchema,
} from '../components'

export const referenceDataHandler = new Hono().get(
  '/reference-data/recommended-locations',
  describeRoute({
    description: '',
    operationId: 'getRecommendedLocation',
    responses: {
      '200': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'Successful Reply': {
                value: {
                  data: [
                    {
                      geoCode: { latitude: 48.85755, longiture: 2.34276 },
                      iataCode: 'PAR',
                      name: 'PARIS',
                      relevance: 0.71,
                      subtype: 'CITY',
                      type: 'recommended-location',
                    },
                    {
                      geoCode: { latitude: 40.41654, longiture: 3.70348 },
                      iataCode: 'MAD',
                      name: 'MADRID',
                      relevance: 0.68,
                      subtype: 'CITY',
                      type: 'recommended-location',
                    },
                  ],
                  meta: {
                    count: 2,
                    links: {
                      self: 'https://test.api.amadeus.com/v1/reference-data/recommended-locations?cityCodes=LON&travelerCountryCode=FR',
                    },
                  },
                },
              },
            },
            schema: resolver(
              z.object({
                data: z.array(RecommendedLocationSchema).exactOptional(),
                meta: MetaSchema.exactOptional(),
                warnings: z.array(WarningSchema).exactOptional(),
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
              'Error 400': {
                value: {
                  errors: [
                    {
                      code: 477,
                      detail: 'invalid query parameter format',
                      source: { example: 'PAR', parameter: 'cityCodes' },
                      status: 400,
                      title: 'INVALID FORMAT',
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
              'Error 500': {
                value: { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] },
              },
            },
            schema: resolver(Error500Schema),
          },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'GET recommended destinations',
    tags: ['recommended-locations'],
  }),
  validator(
    'query',
    z.object({
      cityCodes: z.string(),
      travelerCountryCode: z.string().length(2).default('FR').exactOptional(),
      destinationCountryCodes: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
