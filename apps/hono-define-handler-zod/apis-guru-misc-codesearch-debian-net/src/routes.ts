import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SearchResultSchema = z
  .object({
    context: z
      .string()
      .meta({
        description: 'The full line containing the search result.',
        examples: ['        i3Font cursor_font = load_font("cursor", false);'],
      }),
    context_after: z
      .array(z.string())
      .meta({
        description: 'Up to 2 full lines after the search result (see `context`).',
        examples: [['        xcb_create_glyph_cursor(', '            xcb_connection,']],
      })
      .exactOptional(),
    context_before: z
      .array(z.string())
      .meta({
        description: 'Up to 2 full lines before the search result (see `context`).',
        examples: [['    } else {', '        cursor = xcb_generate_id(xcb_connection);']],
      })
      .exactOptional(),
    line: z
      .uint32()
      .meta({ description: 'Line number containing the search result.', examples: [1313] }),
    package: z
      .string()
      .meta({
        description:
          'The Debian source package containing this search result, including the full Debian version number.',
        examples: ['i3-wm_4.18-1'],
      }),
    path: z
      .string()
      .meta({
        description: 'Path to the file containing the this search result, starting with `package`.',
        examples: ['i3bar/src/xcb.c'],
      }),
  })
  .meta({
    description:
      'A search result matching the specified query. You can use sources.debian.org to view the file contents. See https://github.com/Debian/dcs/blob/master/cmd/dcs-web/show/show.go for how to construct a sources.debian.org URL from a search result.',
  })

export type SearchResult = z.infer<typeof SearchResultSchema>

export const PackageSearchResultSchema = z.object({
  package: z
    .string()
    .meta({
      description:
        'The Debian source package for which up to 2 search results have been aggregated in `results`.',
      examples: ['i3-wm_4.18-1'],
    }),
  results: z.array(SearchResultSchema),
})

export type PackageSearchResult = z.infer<typeof PackageSearchResultSchema>

export const MatchModeParamParamsSchema = z.enum(['literal', 'regexp']).default('regexp')
export const QueryParamParamsSchema = z.string()

export const ApiKeySecurityScheme = { in: 'header', name: 'x-dcs-apikey', type: 'apiKey' }

export const getSearchHandler = defineHandler({
  query: z.object({
    query: z.string(),
    match_mode: z.enum(['literal', 'regexp']).default('regexp').exactOptional(),
  }),
  response: z.array(SearchResultSchema),
})

export const getSearchperpackageHandler = defineHandler({
  query: z.object({
    query: z.string(),
    match_mode: z.enum(['literal', 'regexp']).default('regexp').exactOptional(),
  }),
  response: z.array(PackageSearchResultSchema),
})
