import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, SearchSuggestionsSchema } from '../components'

export const searchSuggestionsHandler = new Hono().get(
  '/search_suggestions',
  describeRoute({
    description: 'Lists suggested terms similar to the search term.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SearchSuggestionsSchema) } },
        description: 'OK',
      },
      '5XX': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Server error.',
      },
    },
    summary: 'Get list of suggested terms similar to the search term',
    tags: ['Product List Page'],
  }),
  validator('query', type({ 'query?': 'string', 'locale?': 'string | null' })),
  (c) => { throw new Error('Not implemented') },
)
