import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
  validator('query', type({ license: 'string', city: 'string', state: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
