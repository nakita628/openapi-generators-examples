import { t, type UnwrapSchema } from 'elysia'

export const ShippingQuoteModel = {
  createShippingQuoteHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
  getShippingQuoteParams: t.Object({ shippingQuoteId: t.String() }),
} as const

export type ShippingQuoteModel = {
  [k in keyof typeof ShippingQuoteModel]: UnwrapSchema<(typeof ShippingQuoteModel)[k]>
}
