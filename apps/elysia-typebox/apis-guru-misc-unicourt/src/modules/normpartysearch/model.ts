import { t, type UnwrapSchema } from 'elysia'

export const NormpartysearchModel = {
  searchNormalizedPartiesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
  searchNormalizedPartiesByIdParams: t.Object({
    normPartySearchId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  searchNormalizedPartiesByIdQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
} as const

export type NormpartysearchModel = {
  [k in keyof typeof NormpartysearchModel]: UnwrapSchema<(typeof NormpartysearchModel)[k]>
}
