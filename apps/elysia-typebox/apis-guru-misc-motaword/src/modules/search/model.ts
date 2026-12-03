import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  searchEverywhereQuery: t.Object({
    query: t.String(),
    'include[]': t.Optional(
      t.Array(t.UnionEnum(['projects', 'documents', 'strings'], { default: undefined })),
    ),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
  checkDocumentsReindexQuery: t.Object({ async_request_key: t.String() }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
