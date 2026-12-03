import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getcountrymatchHandler = new Hono().get(
  '/getcountrymatch',
  describeRoute({
    description: 'Gets a similarity key to use for matching purposes for country name data',
    operationId: 'getcountrymatch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }),
            ),
          },
        },
        description: 'Generated similarity key for country name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for country name data',
    tags: ['Country Match Similarity Key'],
  }),
  validator('query', type({ license: 'string', country: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
