import { t, type UnwrapSchema } from 'elysia'

export const SendOfferToInterestedBuyersModel = {
  sendOfferToInterestedBuyersHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type SendOfferToInterestedBuyersModel = {
  [k in keyof typeof SendOfferToInterestedBuyersModel]: UnwrapSchema<
    (typeof SendOfferToInterestedBuyersModel)[k]
  >
}
