import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getcitystandardHandler = new Hono().get(
  '/getcitystandard',
  describeRoute({
    description:
      'Gets a pre-selected city name standard for US and international cities for various permutations of a given city name.',
    operationId: 'getcitystandard',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  CityStandard: Schema.optionalKey(Schema.String),
                  Code: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Standardized city name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a city name standard for US and international cities',
    tags: ['City Data Standardization'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, city: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
