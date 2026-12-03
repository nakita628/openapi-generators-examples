import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  Error400Schema,
  Error500Schema,
  MetaSchema,
  WarningSchema,
  CategoryRatedAreasSchema,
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

export const locationHandler = new Hono().get(
  '/location/analytics/category-rated-areas',
  describeRoute({
    description: '',
    operationId: 'get-category-rated-areas',
    responses: {
      '200': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'Successful Reply': {
                value: {
                  data: [
                    {
                      categoryScores: {
                        nightLife: { overall: 93 },
                        restaurant: { overall: 99, vegetarian: 82 },
                        shopping: { luxury: 97, overall: 99 },
                        sight: { beachAndPark: 0, historical: 86, overall: 90 },
                      },
                      geoCode: { latitude: 2.160873, longitude: 41.397158 },
                      radius: 200,
                      type: 'category-rated-area',
                    },
                    {
                      categoryScores: {
                        nightLife: { overall: 96 },
                        restaurant: { overall: 99, vegetarian: 92 },
                        shopping: { luxury: 99, overall: 99 },
                        sight: { beachAndPark: 0, historical: 89, overall: 99 },
                      },
                      geoCode: { latitude: 2.160873, longitude: 41.397158 },
                      radius: 500,
                      type: 'category-rated-area',
                    },
                    {
                      categoryScores: {
                        nightLife: { overall: 99 },
                        restaurant: { overall: 99, vegetarian: 99 },
                        shopping: { luxury: 99, overall: 99 },
                        sight: { beachAndPark: 58, historical: 99, overall: 99 },
                      },
                      geoCode: { latitude: 2.160873, longitude: 41.397158 },
                      radius: 1500,
                      type: 'category-rated-area',
                    },
                  ],
                  meta: {
                    count: 3,
                    links: {
                      self: 'https://test.api.amadeus.com/v1/location/analytics/category-rated-areas?latitude=41.397158&longitude=2.160873',
                    },
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(CategoryRatedAreasSchema)),
                  meta: Type.Optional(MetaSchema),
                  warnings: Type.Optional(Type.Array(WarningSchema)),
                }),
              ),
            ),
          },
        },
        description: 'Successful Reply',
      },
      '400': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              example: {
                value: {
                  errors: [
                    {
                      code: 477,
                      detail: 'invalid query parameter format',
                      source: { example: '41.397158', parameter: 'latitude' },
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
              example: {
                value: { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] },
              },
            },
            schema: resolver(toStandardSchemaV1(Error500Schema)),
          },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'GET category rated areas',
    tags: ['category-rated-areas'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        latitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        longitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
