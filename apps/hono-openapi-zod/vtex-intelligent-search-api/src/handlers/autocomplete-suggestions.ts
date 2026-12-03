import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AutocompleteSearchSuggestionsSchema, ErrorSchema } from '../components'

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  describeRoute({
    description: 'Lists the suggested terms and attributes similar to the search term.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AutocompleteSearchSuggestionsSchema) } },
        description: 'OK',
      },
      '5XX': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Server error.',
      },
    },
    summary: 'Get list of suggested terms and attributes similar to the search term',
    tags: ['Autocomplete'],
  }),
  validator(
    'query',
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
