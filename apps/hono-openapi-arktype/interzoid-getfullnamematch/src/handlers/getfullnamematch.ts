import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  describeRoute({
    description:
      'Gets a similarity key for matching purposes for full name data, where first and last name are part of the same field.',
    operationId: 'getfullnamematch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }),
            ),
          },
        },
        description: 'Generated similarity key for full name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for full name data',
    tags: ['Full Name Match Similarity Key'],
  }),
  validator('query', type({ license: 'string', fullname: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
