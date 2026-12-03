import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'City?': 'string',
                'Code?': 'string',
                'Credits?': 'string',
                'RelativeHumidity?': 'string',
                'State?': 'string',
                'TempC?': 'string',
                'TempF?': 'string',
                'VisibilityMiles?': 'string',
                'Weather?': 'string',
                'WindDir?': 'string',
                'WindMPH?': 'string',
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
  validator('query', type({ license: 'string', zip: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
