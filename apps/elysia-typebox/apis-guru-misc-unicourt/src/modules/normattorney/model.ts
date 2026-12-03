import { t, type UnwrapSchema } from 'elysia'

export const NormattorneyModel = {
  getNormAttorneyByIdParams: t.Object({
    normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormJudgesAssociatedWithNormAttorneyParams: t.Object({
    normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormJudgesAssociatedWithNormAttorneyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormLawFirmsAssociatedWithNormAttorneyParams: t.Object({
    normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormLawFirmsAssociatedWithNormAttorneyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormPartiesAssociatedWithNormAttorneyParams: t.Object({
    normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormPartiesAssociatedWithNormAttorneyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getCaseCountAnalyticsByOpposingNormAttorneyForANormAttorneyParams: t.Object({
    normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCaseCountAnalyticsByOpposingNormAttorneyForANormAttorneyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type NormattorneyModel = {
  [k in keyof typeof NormattorneyModel]: UnwrapSchema<(typeof NormattorneyModel)[k]>
}
