import { t, type UnwrapSchema } from 'elysia'

export const CreditCardsModel = {
  ListAllCreditCardsForTheCurrentUserHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  GetACreditCardParams: t.Object({ id: t.Number() }),
} as const

export type CreditCardsModel = {
  [k in keyof typeof CreditCardsModel]: UnwrapSchema<(typeof CreditCardsModel)[k]>
}
