import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('query', v.object({ license: v.string(), city: v.string(), state: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
