import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    operationId: 'get_search',
    summary: 'GET /search',
    description: 'Search players by personaname.',
    tags: ['search'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(type(SearchResponseSchema).array()),
          },
        },
      },
    },
  }),
  validator('query', type({ q: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
