import { t, type UnwrapSchema } from 'elysia'

export const AtozModel = {
  GetProgrammesAtoZSearchParams: t.Object({ letter: t.String({ pattern: '[a-z](0-9)' }) }),
  GetProgrammesAtoZSearchQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    initial_child_count: t.Integer({ minimum: 1, maximum: 4, default: 4 }),
    sort: t.Literal('title'),
    sort_direction: t.UnionEnum(['asc', 'desc'], { default: undefined }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
} as const

export type AtozModel = { [k in keyof typeof AtozModel]: UnwrapSchema<(typeof AtozModel)[k]> }
