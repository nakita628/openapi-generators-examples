import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  codeSearchQuery: t.Object({
    q: t.String(),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
