import { t, type UnwrapSchema } from 'elysia'
import { ConceptRelationSchema } from '../../components/schemas'

export const SearchJsonModel = {
  getSearchJsonQuery: t.Object({
    query: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    fields: t.Optional(
      t.UnionEnum(
        [
          'all',
          'pages',
          'ticker_symbol',
          'links',
          'taxonomy',
          'combinations',
          'geocodes',
          'article_list',
          'scope_notes',
          'search_api_query',
        ],
        { default: undefined },
      ),
    ),
  }),
  getSearchJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(t.Array(ConceptRelationSchema)),
    status: t.Optional(t.String()),
  }),
} as const

export type SearchJsonModel = {
  [k in keyof typeof SearchJsonModel]: UnwrapSchema<(typeof SearchJsonModel)[k]>
}
