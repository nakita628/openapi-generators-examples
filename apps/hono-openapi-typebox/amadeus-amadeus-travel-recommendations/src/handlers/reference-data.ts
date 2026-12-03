import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  Error400Schema,
  Error500Schema,
  MetaSchema,
  RecommendedLocationSchema,
  WarningSchema,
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
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(RecommendedLocationSchema)),
                  meta: Type.Optional(MetaSchema),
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
              'Error 500': {
                value: { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] },
              },
            },
            schema: resolver(toStandardSchemaV1(Error500Schema)),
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
    toStandardSchemaV1(
      Type.Object({
        cityCodes: Type.String(),
        travelerCountryCode: Type.Optional(
          Type.String({ minLength: 2, maxLength: 2, default: 'FR' }),
        ),
        destinationCountryCodes: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
