import { t, type UnwrapSchema } from 'elysia'

export const NormlawfirmsearchModel = {
  searchNormalizedLawFirmsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
  searchNormalizedLawFirmsByIdParams: t.Object({
    normLawFirmSearchId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  searchNormalizedLawFirmsByIdQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
} as const

export type NormlawfirmsearchModel = {
  [k in keyof typeof NormlawfirmsearchModel]: UnwrapSchema<(typeof NormlawfirmsearchModel)[k]>
}
