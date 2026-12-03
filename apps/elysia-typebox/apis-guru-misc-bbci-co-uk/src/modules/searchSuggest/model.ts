import { t, type UnwrapSchema } from 'elysia'

export const SearchSuggestModel = {
  SearchSuggestQuery: t.Object({
    q: t.String(),
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
} as const

export type SearchSuggestModel = {
  [k in keyof typeof SearchSuggestModel]: UnwrapSchema<(typeof SearchSuggestModel)[k]>
}
