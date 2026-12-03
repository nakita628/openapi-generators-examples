import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  GetIDLookupResultsParams: t.Object({
    id_type: t.UnionEnum(['trakt', 'imdb', 'tmdb', 'tvdb'], { default: undefined }),
    id: t.String(),
  }),
  GetIDLookupResultsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['movie', 'show', 'episode', 'person', 'list'], { default: undefined }),
    ),
  }),
  GetIDLookupResultsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTextQueryResultsParams: t.Object({
    id_type: t.UnionEnum(['movie', 'show', 'episode', 'person', 'list'], { default: undefined }),
  }),
  GetTextQueryResultsQuery: t.Object({ query: t.String() }),
  GetTextQueryResultsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTextQueryResultsBody: t.UnionEnum(
    [
      'title',
      'tagline',
      'overview',
      'people',
      'translations',
      'aliases',
      'name',
      'biography',
      'description',
    ],
    { default: undefined },
  ),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
