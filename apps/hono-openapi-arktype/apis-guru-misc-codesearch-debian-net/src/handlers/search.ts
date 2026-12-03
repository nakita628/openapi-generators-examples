import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SearchResultSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description:
      'Performs a search through the full Debian Code Search corpus, blocking until all results are available (might take a few seconds depending on the search query).\n\nSearch results are ordered by their ranking (best results come first).',
    operationId: 'search',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(SearchResultSchema).array()) } },
        description: 'All search results',
      },
      '403': {
        content: {},
        description:
          'The x-dcs-apikey header was either not set at all, or contained an invalid (no longer valid?) API key. Please see https://codesearch.debian.net/apikeys/ for obtaining a key.',
      },
    },
    security: [{ api_key: [] }],
    summary: 'Searches through source code',
    tags: ['search'],
  }),
  validator('query', type({ query: 'string', 'match_mode?': "'literal' | 'regexp'" })),
  (c) => { throw new Error('Not implemented') },
)
