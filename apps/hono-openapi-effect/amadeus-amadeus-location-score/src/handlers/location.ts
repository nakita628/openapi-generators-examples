import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  Error400Schema,
  Error500Schema,
  MetaSchema,
  WarningSchema,
  CategoryRatedAreasSchema,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(CategoryRatedAreasSchema)),
                  meta: Schema.optionalKey(MetaSchema),
                  warnings: Schema.optionalKey(Schema.Array(WarningSchema)),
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
              example: {
                value: { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(Error500Schema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        latitude: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        longitude: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
