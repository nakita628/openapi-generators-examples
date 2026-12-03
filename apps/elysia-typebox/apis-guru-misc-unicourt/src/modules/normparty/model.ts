import { t, type UnwrapSchema } from 'elysia'

export const NormpartyModel = {
  getNormPartyByIdParams: t.Object({ normPartyId: t.String({ minLength: 18, maxLength: 18 }) }),
  getNormAttorneysAssociatedWithNormPartyParams: t.Object({
    normPartyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormAttorneysAssociatedWithNormPartyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormJudgesAssociatedWithNormPartyParams: t.Object({
    normPartyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormJudgesAssociatedWithNormPartyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getNormLawFirmsAssociatedWithNormPartyParams: t.Object({
    normPartyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getNormLawFirmsAssociatedWithNormPartyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getCaseCountAnalyticsByOpposingNormPartyForANormPartyParams: t.Object({
    normPartyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCaseCountAnalyticsByOpposingNormPartyForANormPartyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type NormpartyModel = {
  [k in keyof typeof NormpartyModel]: UnwrapSchema<(typeof NormpartyModel)[k]>
}
