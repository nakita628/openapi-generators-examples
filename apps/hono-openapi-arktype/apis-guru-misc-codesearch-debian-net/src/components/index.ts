import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
})
  .describe(
    'A search result matching the specified query. You can use sources.debian.org to view the file contents. See https://github.com/Debian/dcs/blob/master/cmd/dcs-web/show/show.go for how to construct a sources.debian.org URL from a search result.',
  )
  .configure({ ref: 'SearchResult' })

export type SearchResult = typeof SearchResultSchema.infer

export const PackageSearchResultSchema = type({
  package: type('string').describe(
    'The Debian source package for which up to 2 search results have been aggregated in `results`.',
  ),
  results: type(SearchResultSchema).array(),
}).configure({ ref: 'PackageSearchResult' })

export type PackageSearchResult = typeof PackageSearchResultSchema.infer

export const MatchModeParamParamsSchema = resolver(type("'literal' | 'regexp'"))
export const QueryParamParamsSchema = resolver(type('string'))

export const ApiKeySecurityScheme = { in: 'header', name: 'x-dcs-apikey', type: 'apiKey' }
