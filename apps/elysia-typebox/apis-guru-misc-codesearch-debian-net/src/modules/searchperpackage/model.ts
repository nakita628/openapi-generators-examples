import { t, type UnwrapSchema } from 'elysia'
import { PackageSearchResultSchema } from '../../components/schemas'

export const SearchperpackageModel = {
  searchperpackageQuery: t.Object({
    query: t.String(),
    match_mode: t.Optional(t.UnionEnum(['literal', 'regexp'], { default: 'regexp' })),
  }),
  searchperpackageResponse200: t.Array(PackageSearchResultSchema),
} as const

export type SearchperpackageModel = {
  [k in keyof typeof SearchperpackageModel]: UnwrapSchema<(typeof SearchperpackageModel)[k]>
}
