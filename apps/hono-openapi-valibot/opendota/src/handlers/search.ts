import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json; charset=utf-8': { schema: resolver(v.array(SearchResponseSchema)) },
        },
      },
    },
  }),
  validator('query', v.object({ q: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
