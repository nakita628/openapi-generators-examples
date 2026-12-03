import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getcompanymatchHandler = new Hono().get(
  '/getcompanymatch',
  describeRoute({
    description: 'Gets a similarity key for matching purposes for company name data',
    operationId: 'getcompanymatch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }),
            ),
          },
        },
        description: 'Generated similarity key for company name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for company name data',
    tags: ['Company Name Similarity Key'],
  }),
  validator('query', type({ license: 'string', company: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
