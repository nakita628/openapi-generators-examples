import { t, type UnwrapSchema } from 'elysia'

export const NormjudgeModel = {
  getNormJudgeByIdParams: t.Object({ normJudgeId: t.String({ minLength: 18, maxLength: 18 }) }),
  getNormAttorneysAssociatedWithNormJudgeParams: t.Object({
    normJudgeId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormAttorneysAssociatedWithNormJudgeQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormLawFirmsAssociatedWithNormJudgeParams: t.Object({
    normJudgeId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormLawFirmsAssociatedWithNormJudgeQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormPartiesAssociatedWithNormJudgeParams: t.Object({
    normJudgeId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormPartiesAssociatedWithNormJudgeQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type NormjudgeModel = {
  [k in keyof typeof NormjudgeModel]: UnwrapSchema<(typeof NormjudgeModel)[k]>
}
