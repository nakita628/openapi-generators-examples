import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const SearchResultSchema = Schema.Struct({
  context: Schema.String.annotate({
    description: 'The full line containing the search result.',
    jsonSchemaExamples: ['        i3Font cursor_font = load_font("cursor", false);'],
  }),
  context_after: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Up to 2 full lines after the search result (see `context`).',
      jsonSchemaExamples: [['        xcb_create_glyph_cursor(', '            xcb_connection,']],
    }),
  ),
  context_before: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Up to 2 full lines before the search result (see `context`).',
      jsonSchemaExamples: [['    } else {', '        cursor = xcb_generate_id(xcb_connection);']],
    }),
  ),
  line: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Line number containing the search result.',
    jsonSchemaExamples: [1313],
  }),
  package: Schema.String.annotate({
    description:
      'The Debian source package containing this search result, including the full Debian version number.',
    jsonSchemaExamples: ['i3-wm_4.18-1'],
  }),
  path: Schema.String.annotate({
    description: 'Path to the file containing the this search result, starting with `package`.',
    jsonSchemaExamples: ['i3bar/src/xcb.c'],
  }),
})
  .annotate({
    description:
      'A search result matching the specified query. You can use sources.debian.org to view the file contents. See https://github.com/Debian/dcs/blob/master/cmd/dcs-web/show/show.go for how to construct a sources.debian.org URL from a search result.',
  })
  .annotate({ identifier: 'SearchResult' })

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const PackageSearchResultSchema = Schema.Struct({
  package: Schema.String.annotate({
    description:
      'The Debian source package for which up to 2 search results have been aggregated in `results`.',
    jsonSchemaExamples: ['i3-wm_4.18-1'],
  }),
  results: Schema.Array(SearchResultSchema),
}).annotate({ identifier: 'PackageSearchResult' })

export type PackageSearchResult = Schema.Schema.Type<typeof PackageSearchResultSchema>

export const MatchModeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['literal', 'regexp']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('regexp')),
    ),
  ),
)
export const QueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const ApiKeySecurityScheme = { in: 'header', name: 'x-dcs-apikey', type: 'apiKey' }
