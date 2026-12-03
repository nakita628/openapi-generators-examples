import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SearchResultSchema = v.pipe(
  v.object({
    context: v.pipe(
      v.string(),
      v.description('The full line containing the search result.'),
      v.metadata({ examples: ['        i3Font cursor_font = load_font("cursor", false);'] }),
    ),
    context_after: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Up to 2 full lines after the search result (see `context`).'),
        v.metadata({
          examples: [['        xcb_create_glyph_cursor(', '            xcb_connection,']],
        }),
      ),
    ),
    context_before: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Up to 2 full lines before the search result (see `context`).'),
        v.metadata({
          examples: [['    } else {', '        cursor = xcb_generate_id(xcb_connection);']],
        }),
      ),
    ),
    line: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Line number containing the search result.'),
      v.metadata({ examples: [1313] }),
    ),
    package: v.pipe(
      v.string(),
      v.description(
        'The Debian source package containing this search result, including the full Debian version number.',
      ),
      v.metadata({ examples: ['i3-wm_4.18-1'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('Path to the file containing the this search result, starting with `package`.'),
      v.metadata({ examples: ['i3bar/src/xcb.c'] }),
    ),
  }),
  v.description(
    'A search result matching the specified query. You can use sources.debian.org to view the file contents. See https://github.com/Debian/dcs/blob/master/cmd/dcs-web/show/show.go for how to construct a sources.debian.org URL from a search result.',
  ),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const PackageSearchResultSchema = v.object({
  package: v.pipe(
    v.string(),
    v.description(
      'The Debian source package for which up to 2 search results have been aggregated in `results`.',
    ),
    v.metadata({ examples: ['i3-wm_4.18-1'] }),
  ),
  results: v.array(SearchResultSchema),
})

export type PackageSearchResult = v.InferOutput<typeof PackageSearchResultSchema>

export const MatchModeParamParamsSchema = v.optional(v.picklist(['literal', 'regexp']), 'regexp')
export const QueryParamParamsSchema = v.string()

export const ApiKeySecurityScheme = { in: 'header', name: 'x-dcs-apikey', type: 'apiKey' }

export const getSearchHandler = defineHandler({
  query: v.object({
    query: v.string(),
    match_mode: v.optional(v.picklist(['literal', 'regexp']), 'regexp'),
  }),
  response: v.array(SearchResultSchema),
})

export const getSearchperpackageHandler = defineHandler({
  query: v.object({
    query: v.string(),
    match_mode: v.optional(v.picklist(['literal', 'regexp']), 'regexp'),
  }),
  response: v.array(PackageSearchResultSchema),
})
