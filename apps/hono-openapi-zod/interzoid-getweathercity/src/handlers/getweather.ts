import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                City: z.string().exactOptional(),
                Code: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                RelativeHumidity: z.string().exactOptional(),
                State: z.string().exactOptional(),
                TempC: z.string().exactOptional(),
                TempF: z.string().exactOptional(),
                VisibilityMiles: z.string().exactOptional(),
                Weather: z.string().exactOptional(),
                WindDir: z.string().exactOptional(),
                WindMPH: z.string().exactOptional(),
              }),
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
  validator('query', z.object({ license: z.string(), city: z.string(), state: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
