import { t, type UnwrapSchema } from 'elysia'

export const NormlawfirmModel = {
  getNormLawFirmByIdParams: t.Object({ normLawFirmId: t.String({ minLength: 18, maxLength: 18 }) }),
  getNormAttorneysAssociatedWithNormLawFirmParams: t.Object({
    normLawFirmId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormAttorneysAssociatedWithNormLawFirmQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormJudgesAssociatedWithNormLawFirmParams: t.Object({
    normLawFirmId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormJudgesAssociatedWithNormLawFirmQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormPartiesAssociatedWithNormLawFirmParams: t.Object({
    normLawFirmId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormPartiesAssociatedWithNormLawFirmQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getCaseCountAnalyticsByOpposingNormLawFirmForANormLawFirmParams: t.Object({
    normLawFirmId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCaseCountAnalyticsByOpposingNormLawFirmForANormLawFirmQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type NormlawfirmModel = {
  [k in keyof typeof NormlawfirmModel]: UnwrapSchema<(typeof NormlawfirmModel)[k]>
}
