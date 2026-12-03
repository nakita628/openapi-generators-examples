import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SearchResultSchema = type({
  context: type('string').describe('The full line containing the search result.'),
  'context_after?': type('string[]').describe(
    'Up to 2 full lines after the search result (see `context`).',
  ),
  'context_before?': type('string[]').describe(
    'Up to 2 full lines before the search result (see `context`).',
  ),
  line: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Line number containing the search result.',
  ),
  package: type('string').describe(
    'The Debian source package containing this search result, including the full Debian version number.',
  ),
  path: type('string').describe(
    'Path to the file containing the this search result, starting with `package`.',
  ),
}).describe(
  'A search result matching the specified query. You can use sources.debian.org to view the file contents. See https://github.com/Debian/dcs/blob/master/cmd/dcs-web/show/show.go for how to construct a sources.debian.org URL from a search result.',
)

export type SearchResult = typeof SearchResultSchema.infer

export const PackageSearchResultSchema = type({
  package: type('string').describe(
    'The Debian source package for which up to 2 search results have been aggregated in `results`.',
  ),
  results: type(SearchResultSchema).array(),
})

export type PackageSearchResult = typeof PackageSearchResultSchema.infer

export const MatchModeParamParamsSchema = type("'literal' | 'regexp'")
export const QueryParamParamsSchema = type('string')

export const ApiKeySecurityScheme = { in: 'header', name: 'x-dcs-apikey', type: 'apiKey' }

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({ query: 'string', 'match_mode?': "'literal' | 'regexp'" })['~standard'],
  },
  response: { '~standard': type(SearchResultSchema).array()['~standard'] },
})

export const getSearchperpackageHandler = defineHandler({
  query: {
    '~standard': type({ query: 'string', 'match_mode?': "'literal' | 'regexp'" })['~standard'],
  },
  response: { '~standard': type(PackageSearchResultSchema).array()['~standard'] },
})
