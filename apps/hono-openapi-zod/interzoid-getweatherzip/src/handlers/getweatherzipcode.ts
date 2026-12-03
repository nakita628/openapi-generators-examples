import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
  validator('query', z.object({ license: z.string(), zip: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
