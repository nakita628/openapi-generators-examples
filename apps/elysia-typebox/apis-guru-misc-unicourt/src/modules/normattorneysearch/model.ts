import { t, type UnwrapSchema } from 'elysia'

export const NormattorneysearchModel = {
  searchNormalizedAttorneysQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
  searchNormalizedAttorneysByIdParams: t.Object({
    normAttorneySearchId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  searchNormalizedAttorneysByIdQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
} as const

export type NormattorneysearchModel = {
  [k in keyof typeof NormattorneysearchModel]: UnwrapSchema<(typeof NormattorneysearchModel)[k]>
}
