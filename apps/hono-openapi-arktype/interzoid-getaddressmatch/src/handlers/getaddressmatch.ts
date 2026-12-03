import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  describeRoute({
    description: 'Gets a similarity key for matching purposes for street address data\n',
    operationId: 'getaddressmatch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }),
            ),
          },
        },
        description: 'Generated similarity key for address data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for address data',
    tags: ['Street Address Similarity Key'],
  }),
  validator('query', type({ license: 'string', address: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
