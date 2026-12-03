import { t } from 'elysia'

export const SearchResultSchema = t.Object(
  {
    context: t.String({
      example: '        i3Font cursor_font = load_font("cursor", false);',
      description: 'The full line containing the search result.',
    }),
    context_after: t.Optional(
      t.Array(t.String(), {
        example: ['        xcb_create_glyph_cursor(', '            xcb_connection,'],
        description: 'Up to 2 full lines after the search result (see `context`).',
      }),
    ),
    context_before: t.Optional(
      t.Array(t.String(), {
        example: ['    } else {', '        cursor = xcb_generate_id(xcb_connection);'],
        description: 'Up to 2 full lines before the search result (see `context`).',
      }),
    ),
    line: t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      example: 1313,
      description: 'Line number containing the search result.',
    }),
    package: t.String({
      example: 'i3-wm_4.18-1',
      description:
        'The Debian source package containing this search result, including the full Debian version number.',
    }),
    path: t.String({
      example: 'i3bar/src/xcb.c',
      description: 'Path to the file containing the this search result, starting with `package`.',
    }),
  },
  {
    description:
      'A search result matching the specified query. You can use sources.debian.org to view the file contents. See https://github.com/Debian/dcs/blob/master/cmd/dcs-web/show/show.go for how to construct a sources.debian.org URL from a search result.',
  },
)

export const PackageSearchResultSchema = t.Object({
  package: t.String({
    example: 'i3-wm_4.18-1',
    description:
      'The Debian source package for which up to 2 search results have been aggregated in `results`.',
  }),
  results: t.Array(SearchResultSchema),
})
