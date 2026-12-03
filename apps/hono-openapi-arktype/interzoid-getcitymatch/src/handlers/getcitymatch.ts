import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getcitymatchHandler = new Hono().get(
  '/getcitymatch',
  describeRoute({
    description: 'Gets a similarity key for matching purposes for city name data.',
    operationId: 'getcitymatch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }),
            ),
          },
        },
        description: 'Generated similarity key for city name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for city name data',
    tags: ['City Name Similarity Key'],
  }),
  validator('query', type({ license: 'string', city: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
