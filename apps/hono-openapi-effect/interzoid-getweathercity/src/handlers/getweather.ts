import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getweatherHandler = new Hono().get(
  '/getweather',
  describeRoute({
    description: 'Use city and state to retrieve current US weather information.',
    operationId: 'getweather',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  City: Schema.optionalKey(Schema.String),
                  Code: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  RelativeHumidity: Schema.optionalKey(Schema.String),
                  State: Schema.optionalKey(Schema.String),
                  TempC: Schema.optionalKey(Schema.String),
                  TempF: Schema.optionalKey(Schema.String),
                  VisibilityMiles: Schema.optionalKey(Schema.String),
                  Weather: Schema.optionalKey(Schema.String),
                  WindDir: Schema.optionalKey(Schema.String),
                  WindMPH: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Current weather information for a US city',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'city/state not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets current weather information for a US city and state',
    tags: ['Weather by City and State'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ license: Schema.String, city: Schema.String, state: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
