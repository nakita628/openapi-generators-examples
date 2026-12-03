import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
