import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  Search_Query: t.Object({
    q: t.String(),
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
