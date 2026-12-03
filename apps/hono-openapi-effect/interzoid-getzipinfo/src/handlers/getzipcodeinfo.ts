import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getzipcodeinfoHandler = new Hono().get(
  '/getzipcodeinfo',
  describeRoute({
    description:
      'For a given zip code, detailed information is returned, including city, state, latitude, longitude, area size, and various population demographics, including income, age, and presence of farming data.',
    operationId: 'getzipcodeinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  AreaSquareMiles: Schema.optionalKey(Schema.String),
                  City: Schema.optionalKey(Schema.String),
                  Code: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  ElderlyHouseholdPercent: Schema.optionalKey(Schema.String),
                  FarmerHouseholdPercent: Schema.optionalKey(Schema.String),
                  IncomePercent100k: Schema.optionalKey(Schema.String),
                  IncomePercent200k: Schema.optionalKey(Schema.String),
                  IncomePercent50k: Schema.optionalKey(Schema.String),
                  Latitude: Schema.optionalKey(Schema.String),
                  Longitude: Schema.optionalKey(Schema.String),
                  MarriedHouseholdPercent: Schema.optionalKey(Schema.String),
                  Population: Schema.optionalKey(Schema.String),
                  State: Schema.optionalKey(Schema.String),
                  ZipCode: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Zip code detailed code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'zip code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets detailed zip code information',
    tags: ['Detailed Zip Code Information'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, zip: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
