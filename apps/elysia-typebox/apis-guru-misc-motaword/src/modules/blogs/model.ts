import { t, type UnwrapSchema } from 'elysia'

export const BlogsModel = {
  getBlogPostsQuery: t.Object({
    locale: t.Optional(t.String()),
    fallback: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
  }),
} as const

export type BlogsModel = { [k in keyof typeof BlogsModel]: UnwrapSchema<(typeof BlogsModel)[k]> }
