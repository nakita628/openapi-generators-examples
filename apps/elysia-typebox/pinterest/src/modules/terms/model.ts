import { t, type UnwrapSchema } from 'elysia'

export const TermsModel = {
  termsRelatedListQuery: t.Object({ terms: t.Array(t.String()) }),
  termsSuggestedListQuery: t.Object({
    term: t.String(),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10, default: 4 })),
  }),
} as const

export type TermsModel = { [k in keyof typeof TermsModel]: UnwrapSchema<(typeof TermsModel)[k]> }
