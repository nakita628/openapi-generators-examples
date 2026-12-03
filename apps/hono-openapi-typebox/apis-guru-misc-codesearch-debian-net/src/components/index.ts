import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const SearchResultSchema = Type.Object(
  {
    context: Type.String({
      description: 'The full line containing the search result.',
      examples: ['        i3Font cursor_font = load_font("cursor", false);'],
    }),
    context_after: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Up to 2 full lines after the search result (see `context`).',
        examples: [['        xcb_create_glyph_cursor(', '            xcb_connection,']],
      }),
    ),
    context_before: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Up to 2 full lines before the search result (see `context`).',
        examples: [['    } else {', '        cursor = xcb_generate_id(xcb_connection);']],
      }),
    ),
    line: Type.Integer({
      description: 'Line number containing the search result.',
      examples: [1313],
    }),
    package: Type.String({
      description:
        'The Debian source package containing this search result, including the full Debian version number.',
      examples: ['i3-wm_4.18-1'],
    }),
    path: Type.String({
      description: 'Path to the file containing the this search result, starting with `package`.',
      examples: ['i3bar/src/xcb.c'],
    }),
  },
  {
    ref: 'SearchResult',
    description:
      'A search result matching the specified query. You can use sources.debian.org to view the file contents. See https://github.com/Debian/dcs/blob/master/cmd/dcs-web/show/show.go for how to construct a sources.debian.org URL from a search result.',
  },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const PackageSearchResultSchema = Type.Object(
  {
    package: Type.String({
      description:
        'The Debian source package for which up to 2 search results have been aggregated in `results`.',
      examples: ['i3-wm_4.18-1'],
    }),
    results: Type.Array(SearchResultSchema),
  },
  { ref: 'PackageSearchResult' },
)

export type PackageSearchResult = Static<typeof PackageSearchResultSchema>

export const MatchModeParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('literal'), Type.Literal('regexp')], { default: 'regexp' }),
    ),
  ),
)
export const QueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = { in: 'header', name: 'x-dcs-apikey', type: 'apiKey' }
