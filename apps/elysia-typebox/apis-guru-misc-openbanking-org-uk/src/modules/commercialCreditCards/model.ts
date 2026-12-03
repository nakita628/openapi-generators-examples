import { t, type UnwrapSchema } from 'elysia'

export const CommercialCreditCardsModel = {
  getCommercialCreditCardsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  headCommercialCreditCardsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
} as const

export type CommercialCreditCardsModel = {
  [k in keyof typeof CommercialCreditCardsModel]: UnwrapSchema<
    (typeof CommercialCreditCardsModel)[k]
  >
}
