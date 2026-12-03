import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getweatherzipcodeHandler = new Hono().get(
  '/getweatherzipcode',
  describeRoute({
    description: 'Use a US zip code to retrieve current weather information',
    operationId: 'getweatherzipcode',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  City: v.string(),
                  Code: v.string(),
                  Credits: v.string(),
                  RelativeHumidity: v.string(),
                  State: v.string(),
                  TempC: v.string(),
                  TempF: v.string(),
                  VisibilityMiles: v.string(),
                  Weather: v.string(),
                  WindDir: v.string(),
                  WindMPH: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'Current weather information for zip code',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'zip code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets current weather information for a US zip code',
    tags: ['Weather by Zip Code'],
  }),
  validator('query', v.object({ license: v.string(), zip: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
