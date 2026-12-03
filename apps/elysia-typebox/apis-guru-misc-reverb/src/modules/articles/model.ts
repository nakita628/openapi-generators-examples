import { t, type UnwrapSchema } from 'elysia'

export const ArticlesModel = {
  getArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
    exclude_featured: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type ArticlesModel = {
  [k in keyof typeof ArticlesModel]: UnwrapSchema<(typeof ArticlesModel)[k]>
}
