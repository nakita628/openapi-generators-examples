import { t, type UnwrapSchema } from 'elysia'

export const NormjudgesearchModel = {
  searchNormalizedJudgesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
  searchNormalizedJudgesByIdParams: t.Object({
    normJudgeSearchId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  searchNormalizedJudgesByIdQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 1 })),
  }),
} as const

export type NormjudgesearchModel = {
  [k in keyof typeof NormjudgesearchModel]: UnwrapSchema<(typeof NormjudgesearchModel)[k]>
}
