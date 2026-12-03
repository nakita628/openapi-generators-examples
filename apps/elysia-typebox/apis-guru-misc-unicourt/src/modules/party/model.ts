import { t, type UnwrapSchema } from 'elysia'

export const PartyModel = {
  getPartyByIdParams: t.Object({ partyId: t.String({ minLength: 18, maxLength: 18 }) }),
  getPartyAssociatedAttorneysParams: t.Object({
    partyId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getPartyAssociatedAttorneysQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type PartyModel = { [k in keyof typeof PartyModel]: UnwrapSchema<(typeof PartyModel)[k]> }
