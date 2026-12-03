import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) }))),
  (c) => { throw new Error('Not implemented') },
)
